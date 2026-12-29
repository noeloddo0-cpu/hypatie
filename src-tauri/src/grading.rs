//! Moteur de correction des réponses.
//!
//! - QCM / choix multiples : comparaison d'ensembles d'indices.
//! - Numérique : évaluation d'une expression (fractions, racines, pi...) avec tolérance.
//! - Expression algébrique : équivalence par évaluation sur un jeu de points.
//! - Réponse courte : normalisation (casse, accents, espaces, ponctuation).

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "camelCase")]
pub enum AnswerSpec {
    Qcm { correct: Vec<usize> },
    Multi { correct: Vec<usize> },
    Numeric {
        value: f64,
        #[serde(default)]
        tolerance: Option<f64>,
    },
    Expression {
        expected: String,
        #[serde(default = "default_variable")]
        variable: String,
    },
    Short { accepted: Vec<String> },
}

fn default_variable() -> String {
    "x".to_string()
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct GradeResult {
    pub correct: bool,
    pub message: String,
    pub normalized: Option<String>,
}

impl GradeResult {
    fn ok(message: &str) -> Self {
        Self { correct: true, message: message.to_string(), normalized: None }
    }
    fn ko(message: &str) -> Self {
        Self { correct: false, message: message.to_string(), normalized: None }
    }
}

fn parse_indices(raw: &str) -> Option<Vec<usize>> {
    let mut out: Vec<usize> = Vec::new();
    for part in raw.split(|c: char| c == ',' || c == ';' || c.is_whitespace()) {
        let p = part.trim();
        if p.is_empty() {
            continue;
        }
        let n: usize = p.parse().ok()?;
        if !out.contains(&n) {
            out.push(n);
        }
    }
    out.sort_unstable();
    Some(out)
}

fn normalize_short(raw: &str) -> String {
    let lowered = raw.trim().to_lowercase();
    let mut cleaned = String::with_capacity(lowered.len());
    for c in lowered.chars() {
        let mapped = match c {
            'à' | 'â' | 'ä' | 'á' => 'a',
            'é' | 'è' | 'ê' | 'ë' => 'e',
            'î' | 'ï' | 'í' => 'i',
            'ô' | 'ö' | 'ó' => 'o',
            'ù' | 'û' | 'ü' | 'ú' => 'u',
            'ç' => 'c',
            'ñ' => 'n',
            'œ' => 'o',
            '’' | '‘' => '\'',
            other => other,
        };
        if mapped.is_alphanumeric() || mapped == '\'' || mapped == '-' || mapped == '_' {
            cleaned.push(mapped);
        } else {
            cleaned.push(' ');
        }
    }
    let mut out = String::with_capacity(cleaned.len());
    for word in cleaned.split_whitespace() {
        if !out.is_empty() {
            out.push(' ');
        }
        out.push_str(word);
    }
    out
}

fn normalize_math(raw: &str) -> String {
    let trimmed = raw.trim();
    let mut out = String::with_capacity(trimmed.len() + 4);
    for c in trimmed.chars() {
        match c {
            '−' | '–' => out.push('-'),
            '×' | '·' => out.push('*'),
            '÷' => out.push('/'),
            '√' => out.push_str("sqrt"),
            'π' => out.push_str("pi"),
            '²' => out.push_str("^2"),
            '³' => out.push_str("^3"),
            other => out.push(other),
        }
    }
    out
}

// ---------------------------------------------------------------------------
// Analyseur d'expressions
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, PartialEq)]
enum Token {
    Num(f64),
    Ident(String),
    Plus,
    Minus,
    Star,
    Slash,
    Caret,
    LParen,
    RParen,
}

fn tokenize(src: &str) -> Result<Vec<Token>, String> {
    let chars: Vec<char> = normalize_math(src).chars().collect();
    let mut tokens = Vec::new();
    let mut i = 0;
    while i < chars.len() {
        let c = chars[i];
        if c.is_whitespace() {
            i += 1;
            continue;
        }
        if c.is_ascii_digit() || c == '.' || c == ',' {
            let start = i;
            let mut seen_dot = false;
            while i < chars.len() && (chars[i].is_ascii_digit() || chars[i] == '.' || chars[i] == ',') {
                if chars[i] == '.' || chars[i] == ',' {
                    if seen_dot {
                        return Err("Nombre mal formé".into());
                    }
                    seen_dot = true;
                }
                i += 1;
            }
            let s: String = chars[start..i].iter().map(|&ch| if ch == ',' { '.' } else { ch }).collect();
            let n: f64 = s.parse().map_err(|_| "Nombre mal formé")?;
            tokens.push(Token::Num(n));
            continue;
        }
        if c.is_alphabetic() {
            let start = i;
            while i < chars.len() && chars[i].is_alphabetic() {
                i += 1;
            }
            let s: String = chars[start..i].iter().collect::<String>().to_lowercase();
            tokens.push(Token::Ident(s));
            continue;
        }
        match c {
            '+' => tokens.push(Token::Plus),
            '-' => tokens.push(Token::Minus),
            '*' => tokens.push(Token::Star),
            '/' => tokens.push(Token::Slash),
            '^' => tokens.push(Token::Caret),
            '(' => tokens.push(Token::LParen),
            ')' => tokens.push(Token::RParen),
            _ => return Err(format!("Caractère non reconnu : « {c} »")),
        }
        i += 1;
    }
    if tokens.is_empty() {
        return Err("Réponse vide".into());
    }
    Ok(tokens)
}

#[derive(Debug, Clone)]
enum Node {
    Num(f64),
    Var(String),
    Neg(Box<Node>),
    Binary(char, Box<Node>, Box<Node>),
    Call(String, Box<Node>),
}

struct Parser<'a> {
    tokens: &'a [Token],
    pos: usize,
}

impl<'a> Parser<'a> {
    fn new(tokens: &'a [Token]) -> Self {
        Self { tokens, pos: 0 }
    }

    fn peek(&self) -> Option<&Token> {
        self.tokens.get(self.pos)
    }

    fn next(&mut self) -> Option<Token> {
        let t = self.tokens.get(self.pos).cloned();
        if t.is_some() {
            self.pos += 1;
        }
        t
    }

    fn parse_expr(&mut self) -> Result<Node, String> {
        let mut left = self.parse_term()?;
        loop {
            match self.peek() {
                Some(Token::Plus) => {
                    self.next();
                    let right = self.parse_term()?;
                    left = Node::Binary('+', Box::new(left), Box::new(right));
                }
                Some(Token::Minus) => {
                    self.next();
                    let right = self.parse_term()?;
                    left = Node::Binary('-', Box::new(left), Box::new(right));
                }
                _ => break,
            }
        }
        Ok(left)
    }

    fn starts_primary(t: &Token) -> bool {
        matches!(t, Token::Num(_) | Token::Ident(_) | Token::LParen)
    }

    fn parse_term(&mut self) -> Result<Node, String> {
        let mut left = self.parse_unary()?;
        loop {
            match self.peek() {
                Some(Token::Star) => {
                    self.next();
                    let right = self.parse_unary()?;
                    left = Node::Binary('*', Box::new(left), Box::new(right));
                }
                Some(Token::Slash) => {
                    self.next();
                    let right = self.parse_unary()?;
                    left = Node::Binary('/', Box::new(left), Box::new(right));
                }
                Some(t) if Self::starts_primary(t) => {
                    // Multiplication implicite : 2x, 3(x+1), (x+1)(x-1), x sqrt(x)
                    let right = self.parse_unary()?;
                    left = Node::Binary('*', Box::new(left), Box::new(right));
                }
                _ => break,
            }
        }
        Ok(left)
    }

    fn parse_unary(&mut self) -> Result<Node, String> {
        match self.peek() {
            Some(Token::Minus) => {
                self.next();
                Ok(Node::Neg(Box::new(self.parse_unary()?)))
            }
            Some(Token::Plus) => {
                self.next();
                self.parse_unary()
            }
            _ => self.parse_power(),
        }
    }

    fn parse_power(&mut self) -> Result<Node, String> {
        let base = self.parse_primary()?;
        if matches!(self.peek(), Some(Token::Caret)) {
            self.next();
            let exponent = self.parse_unary()?;
            Ok(Node::Binary('^', Box::new(base), Box::new(exponent)))
        } else {
            Ok(base)
        }
    }

    fn parse_primary(&mut self) -> Result<Node, String> {
        match self.next() {
            Some(Token::Num(n)) => Ok(Node::Num(n)),
            Some(Token::Ident(name)) => {
                if matches!(self.peek(), Some(Token::LParen)) {
                    if is_function(&name) {
                        self.next(); // (
                        let arg = self.parse_expr()?;
                        match self.next() {
                            Some(Token::RParen) => Ok(Node::Call(name, Box::new(arg))),
                            _ => Err("Parenthèse fermante attendue".into()),
                        }
                    } else {
                        // Exemple : x(x+1) -> multiplication implicite
                        Ok(Node::Var(name))
                    }
                } else {
                    Ok(Node::Var(name))
                }
            }
            Some(Token::LParen) => {
                let e = self.parse_expr()?;
                match self.next() {
                    Some(Token::RParen) => Ok(e),
                    _ => Err("Parenthèse fermante attendue".into()),
                }
            }
            Some(t) => Err(format!("Expression invalide près de {t:?}")),
            None => Err("Expression incomplète".into()),
        }
    }
}

fn is_function(name: &str) -> bool {
    matches!(
        name,
        "sqrt" | "ln" | "log" | "exp" | "sin" | "cos" | "tan" | "abs" | "floor" | "ceil" | "round"
    )
}

fn parse(src: &str) -> Result<Node, String> {
    let tokens = tokenize(src)?;
    let mut parser = Parser::new(&tokens);
    let node = parser.parse_expr()?;
    if parser.pos != tokens.len() {
        return Err("Expression mal formée".into());
    }
    Ok(node)
}

fn eval(node: &Node, var_name: &str, x: f64) -> Result<f64, String> {
    match node {
        Node::Num(n) => Ok(*n),
        Node::Var(name) => match name.as_str() {
            "pi" => Ok(std::f64::consts::PI),
            "e" => Ok(std::f64::consts::E),
            n if n == var_name => Ok(x),
            other => Err(format!("Symbole inconnu : {other}")),
        },
        Node::Neg(a) => Ok(-eval(a, var_name, x)?),
        Node::Binary(op, a, b) => {
            let va = eval(a, var_name, x)?;
            let vb = eval(b, var_name, x)?;
            let out = match op {
                '+' => va + vb,
                '-' => va - vb,
                '*' => va * vb,
                '/' => {
                    if vb.abs() < 1e-14 {
                        return Err("Division par zéro".into());
                    }
                    va / vb
                }
                '^' => {
                    if va < 0.0 && vb.fract() != 0.0 {
                        return Err("Puissance non définie".into());
                    }
                    va.powf(vb)
                }
                _ => return Err("Opérateur inconnu".into()),
            };
            if out.is_finite() { Ok(out) } else { Err("Valeur non finie".into()) }
        }
        Node::Call(name, a) => {
            let v = eval(a, var_name, x)?;
            let out = match name.as_str() {
                "sqrt" => {
                    if v < 0.0 {
                        return Err("Racine d'un négatif".into());
                    }
                    v.sqrt()
                }
                "ln" => {
                    if v <= 0.0 {
                        return Err("Logarithme d'un nombre non positif".into());
                    }
                    v.ln()
                }
                "log" => {
                    if v <= 0.0 {
                        return Err("Logarithme d'un nombre non positif".into());
                    }
                    v.log10()
                }
                "exp" => v.exp(),
                "sin" => v.sin(),
                "cos" => v.cos(),
                "tan" => v.tan(),
                "abs" => v.abs(),
                "floor" => v.floor(),
                "ceil" => v.ceil(),
                "round" => v.round(),
                _ => return Err("Fonction inconnue".into()),
            };
            if out.is_finite() { Ok(out) } else { Err("Valeur non finie".into()) }
        }
    }
}

fn nearly_equal(a: f64, b: f64, rel: f64, abs: f64) -> bool {
    (a - b).abs() <= abs.max(rel * a.abs().max(b.abs()))
}

fn check_numeric(expected: f64, raw: &str, tolerance: Option<f64>) -> Result<f64, String> {
    let node = parse(raw)?;
    let value = eval(&node, "x", 0.0)?;
    let tol = tolerance.unwrap_or_else(|| 5e-4_f64.max(expected.abs() * 1e-4));
    if nearly_equal(value, expected, 0.0, tol) {
        Ok(value)
    } else {
        Err(format!("Valeur obtenue : {value}"))
    }
}

fn check_expression(expected: &str, user: &str, variable: &str) -> Result<(), String> {
    let exp_node = parse(expected).map_err(|_| "Corrigé invalide".to_string())?;
    let usr_node = parse(user)?;
    let samples = [
        -3.0, -2.0, -1.0, -0.63, -0.5, 0.0, 0.37, 0.5, 0.83, 1.0, 1.23, 2.0, 2.71, 3.0, 3.41, 4.19, 5.61, 6.77,
    ];
    let mut compared = 0usize;
    for &x in &samples {
        let e = eval(&exp_node, variable, x);
        let u = eval(&usr_node, variable, x);
        match (e, u) {
            (Ok(ev), Ok(uv)) => {
                compared += 1;
                if !nearly_equal(ev, uv, 1e-6, 1e-7) {
                    return Err("Les deux expressions donnent des valeurs différentes.".into());
                }
            }
            (Err(_), Err(_)) => {
                // Même domaine de définition sur ce point : on continue.
            }
            (Err(_), Ok(_)) | (Ok(_), Err(_)) => {
                // L'égalité de deux expressions exige aussi l'égalité des domaines.
                return Err("Les domaines de définition ne coïncident pas.".into());
            }
        }
    }
    if compared >= 4 {
        Ok(())
    } else {
        Err("Impossible de comparer les expressions (vérifie la syntaxe).".into())
    }
}

pub fn grade(spec: &AnswerSpec, user_answer: &str) -> GradeResult {
    match spec {
        AnswerSpec::Qcm { correct } => {
            let mut expected = correct.clone();
            expected.sort_unstable();
            match parse_indices(user_answer) {
                Some(given) if given == expected => GradeResult::ok("Bonne réponse."),
                Some(_) => GradeResult::ko("Ce n'est pas la bonne réponse."),
                None => GradeResult::ko("Réponse illisible."),
            }
        }
        AnswerSpec::Multi { correct } => {
            let mut expected = correct.clone();
            expected.sort_unstable();
            expected.dedup();
            match parse_indices(user_answer) {
                Some(given) if given == expected => GradeResult::ok("Toutes les bonnes réponses sont cochées."),
                Some(given) if given.is_empty() => GradeResult::ko("Sélectionne au moins une réponse."),
                Some(_) => GradeResult::ko("Il manque une bonne réponse ou une réponse est en trop."),
                None => GradeResult::ko("Réponse illisible."),
            }
        }
        AnswerSpec::Numeric { value, tolerance } => match check_numeric(*value, user_answer, *tolerance) {
            Ok(v) => GradeResult {
                correct: true,
                message: "Valeur correcte.".into(),
                normalized: Some(format!("{v}")),
            },
            Err(e) => GradeResult::ko(&format!("Ce n'est pas la bonne valeur. ({e})")),
        },
        AnswerSpec::Expression { expected, variable } => match check_expression(expected, user_answer, variable) {
            Ok(()) => GradeResult::ok("Expression équivalente au corrigé."),
            Err(e) => GradeResult::ko(&e),
        },
        AnswerSpec::Short { accepted } => {
            let given = normalize_short(user_answer);
            if given.is_empty() {
                return GradeResult::ko("Réponse vide.");
            }
            if accepted.iter().any(|a| normalize_short(a) == given) {
                GradeResult::ok("Bonne réponse.")
            } else {
                GradeResult::ko("Ce n'est pas la réponse attendue.")
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn qcm_and_multi() {
        let q = AnswerSpec::Qcm { correct: vec![2] };
        assert!(grade(&q, "2").correct);
        assert!(!grade(&q, "1").correct);
        let m = AnswerSpec::Multi { correct: vec![0, 2] };
        assert!(grade(&m, "2,0").correct);
        assert!(!grade(&m, "0").correct);
        assert!(grade(&m, "2; 0;").correct);
    }

    #[test]
    fn numeric_accepts_fractions_and_sqrt() {
        let spec = AnswerSpec::Numeric { value: 2.0 / 3.0, tolerance: None };
        assert!(grade(&spec, "2/3").correct);
        assert!(grade(&spec, "0,6666667").correct);
        assert!(!grade(&spec, "0,66").correct);
        let s2 = AnswerSpec::Numeric { value: std::f64::consts::SQRT_2, tolerance: Some(0.001) };
        assert!(grade(&s2, "sqrt(2)").correct);
        assert!(grade(&s2, "1,414").correct);
    }

    #[test]
    fn expression_equivalence() {
        let spec = AnswerSpec::Expression { expected: "x^2-1".into(), variable: "x".into() };
        assert!(grade(&spec, "(x-1)(x+1)").correct);
        assert!(grade(&spec, "x*x - 1").correct);
        assert!(!grade(&spec, "x^2+1").correct);
        let frac = AnswerSpec::Expression { expected: "1/(x-1)".into(), variable: "x".into() };
        assert!(grade(&frac, "(x+1)/(x^2-1)").correct == false); // domaine différent (x=-1)
        assert!(grade(&frac, "1/(x-1)").correct);
    }

    #[test]
    fn short_normalization() {
        let spec = AnswerSpec::Short { accepted: vec!["équation".into(), "inconnue".into()] };
        assert!(grade(&spec, "  EQUATION ").correct);
        assert!(grade(&spec, "inconnue.").correct);
        assert!(!grade(&spec, "inequation").correct);
    }
}
