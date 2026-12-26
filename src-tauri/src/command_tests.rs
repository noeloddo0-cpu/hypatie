//! Tests des commandes Tauri : vérifient le câblage IPC (noms des commandes et
//! des arguments camelCase côté interface) et les flux complets sur une base
//! SQLite en mémoire, sans ouvrir de fenêtre.

use super::*;
use serde_json::{json, Value};
use tauri::ipc::{CallbackFn, InvokeBody};
use tauri::test::{get_ipc_response, mock_builder, mock_context, noop_assets, MockRuntime, INVOKE_KEY};
use tauri::webview::InvokeRequest;

fn mock_app() -> tauri::App<MockRuntime> {
    let conn = Connection::open_in_memory().expect("base en mémoire");
    init_db(&conn).expect("schéma");
    mock_builder()
        .manage(Db(Mutex::new(conn)))
        .invoke_handler(tauri::generate_handler![
            bootstrap,
            create_profile,
            verify_pin,
            change_pin,
            record_attempt,
            save_exam_session,
            delete_exam_session,
            save_setting,
            reset_progress,
            reset_all,
            import_backup,
            grade_answer
        ])
        .build(mock_context(noop_assets()))
        .expect("application factice")
}

fn invoke(
    webview: &tauri::WebviewWindow<MockRuntime>,
    cmd: &str,
    body: Value,
) -> Result<Value, Value> {
    let response = get_ipc_response(
        webview,
        InvokeRequest {
            cmd: cmd.into(),
            callback: CallbackFn(0),
            error: CallbackFn(1),
            url: "http://tauri.localhost".parse().unwrap(),
            body: InvokeBody::Json(body),
            headers: Default::default(),
            invoke_key: INVOKE_KEY.to_string(),
        },
    );
    match response {
        Ok(body) => Ok(body.deserialize::<Value>().unwrap()),
        Err(err) => Err(err),
    }
}

#[test]
fn profile_pin_and_bootstrap_flow() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    // Au départ : aucun profil, aucune donnée.
    let boot = invoke(&webview, "bootstrap", json!({})).expect("bootstrap");
    assert!(boot["profile"].is_null());
    assert_eq!(boot["attempts"].as_array().unwrap().len(), 0);
    assert_eq!(boot["sessions"].as_array().unwrap().len(), 0);
    assert_eq!(boot["reviews"].as_array().unwrap().len(), 0);

    // Création du profil (le corps reproduit exactement ce qu'envoie src/lib/api.ts).
    let created = invoke(&webview, "create_profile", json!({ "name": "Lina", "pin": "1234" }))
        .expect("create_profile");
    assert_eq!(created["profile"]["name"], "Lina");
    assert!(created["profile"]["pinHash"].is_null(), "le condensat ne doit jamais sortir");

    // Vérification du code.
    assert_eq!(
        invoke(&webview, "verify_pin", json!({ "pin": "1234" })).unwrap(),
        json!(true)
    );
    assert_eq!(
        invoke(&webview, "verify_pin", json!({ "pin": "0000" })).unwrap(),
        json!(false)
    );

    // Changement de code : mauvais code actuel refusé, bon code accepté.
    assert!(invoke(&webview, "change_pin", json!({ "currentPin": "0000", "newPin": "5678" })).is_err());
    invoke(&webview, "change_pin", json!({ "currentPin": "1234", "newPin": "5678" }))
        .expect("change_pin");
    assert_eq!(
        invoke(&webview, "verify_pin", json!({ "pin": "5678" })).unwrap(),
        json!(true)
    );
    assert_eq!(
        invoke(&webview, "verify_pin", json!({ "pin": "1234" })).unwrap(),
        json!(false)
    );
}

#[test]
fn attempts_reviews_settings_and_exam_sessions() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    invoke(&webview, "create_profile", json!({ "name": "Lina", "pin": "1234" })).unwrap();

    // Tentative réussie : la révision revient dans 3 jours.
    let bundle = invoke(
        &webview,
        "record_attempt",
        json!({
            "input": {
                "exerciseId": "2nde-logique-ex1",
                "chapterId": "2nde-logique",
                "levelId": "seconde",
                "mode": "practice",
                "correct": true,
                "score": 1,
                "maxScore": 1,
                "durationSec": 42,
                "answer": "1"
            }
        }),
    )
    .expect("record_attempt");
    assert_eq!(bundle["review"]["intervalDays"], json!(3));
    assert_eq!(bundle["review"]["reps"], json!(1));
    assert_eq!(bundle["review"]["lastResult"], json!(true));
    assert!(bundle["attempt"]["id"].as_str().unwrap().len() > 8);
    assert!(bundle["attempt"]["createdAt"].is_string());

    // Tentative échouée sur le même exercice : retour à 1 jour, série remise à zéro.
    let bundle = invoke(
        &webview,
        "record_attempt",
        json!({
            "input": {
                "exerciseId": "2nde-logique-ex1",
                "chapterId": "2nde-logique",
                "levelId": "seconde",
                "mode": "review",
                "correct": false,
                "score": 0,
                "maxScore": 1,
                "durationSec": 20,
                "answer": "2"
            }
        }),
    )
    .expect("record_attempt échec");
    assert_eq!(bundle["review"]["intervalDays"], json!(1));
    assert_eq!(bundle["review"]["reps"], json!(0));
    assert_eq!(bundle["review"]["lapses"], json!(1));
    assert_eq!(bundle["review"]["lastResult"], json!(false));

    // Réglages : tempo et mouvement réduit.
    invoke(&webview, "save_setting", json!({ "key": "tempo", "value": "0.7" })).unwrap();
    invoke(&webview, "save_setting", json!({ "key": "reducedMotion", "value": "always" })).unwrap();

    // Copie d'examen : sauvegarde, relecture, suppression.
    let session = json!({
        "id": "session-test-1",
        "examId": "exam-premiere-anticipe-1",
        "levelId": "premiere",
        "startedAt": "2026-12-26T10:00:00.000Z",
        "finishedAt": null,
        "remainingSec": 5400,
        "status": "in_progress",
        "answersJson": "{\"q1\":\"B\"}",
        "score": 0,
        "maxScore": 20,
        "currentIndex": 1
    });
    invoke(&webview, "save_exam_session", json!({ "session": session })).expect("save_exam_session");

    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["attempts"].as_array().unwrap().len(), 2);
    assert_eq!(boot["reviews"].as_array().unwrap().len(), 1);
    assert_eq!(boot["settings"]["tempo"], "0.7");
    assert_eq!(boot["settings"]["reducedMotion"], "always");
    assert_eq!(boot["sessions"].as_array().unwrap().len(), 1);
    assert_eq!(boot["sessions"][0]["remainingSec"], 5400);
    assert!(boot["sessions"][0]["finishedAt"].is_null());

    invoke(&webview, "delete_exam_session", json!({ "id": "session-test-1" })).unwrap();
    let boot = invoke(&webview, "bootstrap", json!({})).unwrap();
    assert_eq!(boot["sessions"].as_array().unwrap().len(), 0);

    // Effacer la progression conserve le profil et les réglages.
    let after_reset = invoke(&webview, "reset_progress", json!({})).expect("reset_progress");
    assert_eq!(after_reset["profile"]["name"], "Lina");
    assert_eq!(after_reset["attempts"].as_array().unwrap().len(), 0);
    assert_eq!(after_reset["reviews"].as_array().unwrap().len(), 0);
    assert_eq!(after_reset["settings"]["tempo"], "0.7");
}

#[test]
fn import_backup_and_reset_all() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    invoke(&webview, "create_profile", json!({ "name": "Lina", "pin": "1234" })).unwrap();
    invoke(&webview, "save_setting", json!({ "key": "tempo", "value": "1.4" })).unwrap();

    let imported = invoke(
        &webview,
        "import_backup",
        json!({
            "payload": {
                "attempts": [{
                    "id": "a-1",
                    "exerciseId": "2nde-logique-ex1",
                    "chapterId": "2nde-logique",
                    "levelId": "seconde",
                    "mode": "practice",
                    "correct": true,
                    "score": 1,
                    "maxScore": 1,
                    "durationSec": 15,
                    "answer": "1",
                    "createdAt": "2026-12-20T09:00:00.000Z"
                }],
                "sessions": [],
                "reviews": [{
                    "exerciseId": "2nde-logique-ex1",
                    "chapterId": "2nde-logique",
                    "levelId": "seconde",
                    "dueAt": "2026-12-23T09:00:00.000Z",
                    "intervalDays": 3,
                    "ease": 2.5,
                    "reps": 1,
                    "lapses": 0,
                    "lastResult": true
                }],
                "settings": { "tempo": "0.7", "reducedMotion": "always" }
            }
        }),
    )
    .expect("import_backup");

    assert_eq!(imported["profile"]["name"], "Lina", "le profil est conservé");
    assert_eq!(imported["attempts"].as_array().unwrap().len(), 1);
    assert_eq!(imported["reviews"][0]["intervalDays"], 3);
    assert_eq!(imported["settings"]["tempo"], "0.7");
    assert_eq!(imported["settings"]["reducedMotion"], "always");
    // Le code secret n'est pas touché par l'import.
    assert_eq!(
        invoke(&webview, "verify_pin", json!({ "pin": "1234" })).unwrap(),
        json!(true)
    );

    // Tout effacer remet le carnet à zéro.
    let wiped = invoke(&webview, "reset_all", json!({})).expect("reset_all");
    assert!(wiped["profile"].is_null());
    assert_eq!(wiped["attempts"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["sessions"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["reviews"].as_array().unwrap().len(), 0);
    assert_eq!(wiped["settings"].as_object().unwrap().len(), 0);
}

#[test]
fn grade_answer_command_matches_ui_payload() {
    let app = mock_app();
    let webview = tauri::WebviewWindowBuilder::new(&app, "main", Default::default())
        .build()
        .expect("webview factice");

    // Même forme que `JSON.stringify(exercise.answer)` côté React.
    let qcm = invoke(
        &webview,
        "grade_answer",
        json!({
            "spec": "{\"type\":\"multi\",\"correct\":[1,2]}",
            "userAnswer": "2,1"
        }),
    )
    .expect("grade_answer multi");
    assert_eq!(qcm["correct"], json!(true));

    let numeric = invoke(
        &webview,
        "grade_answer",
        json!({
            "spec": "{\"type\":\"numeric\",\"value\":1.41421356,\"tolerance\":0.001}",
            "userAnswer": "sqrt(2)"
        }),
    )
    .expect("grade_answer numeric");
    assert_eq!(numeric["correct"], json!(true));

    let wrong = invoke(
        &webview,
        "grade_answer",
        json!({
            "spec": "{\"type\":\"qcm\",\"correct\":[1]}",
            "userAnswer": "0"
        }),
    )
    .expect("grade_answer qcm");
    assert_eq!(wrong["correct"], json!(false));
    assert!(wrong["message"].as_str().unwrap().len() > 3);
}
