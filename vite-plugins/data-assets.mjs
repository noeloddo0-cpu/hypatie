import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createJiti } from "jiti";

const VIRTUAL_PREFIX = "virtual:hypatie-data/";
const RESOLVED_PREFIX = "\0" + VIRTUAL_PREFIX;

function shortHash(text) {
  return crypto.createHash("sha256").update(text).digest("hex").slice(0, 10);
}

/**
 * Génère, à partir des sources TypeScript de `src/data`, des instantanés JSON
 * séparés :
 *   - `catalog`   : niveaux, chapitres, cours, exercices du parcours et examens
 *                   (sans les corrigés des sujets embarqués) ;
 *   - `bank`      : banque d'énoncés du cahier (sans les corrigés) ;
 *   - `solutions` : un fichier JSON par chapitre du cahier, chargé à la demande ;
 *   - `paper-solutions` : un fichier JSON par devoir type LLG / Henry-IV,
 *                   chargé à la demande à la correction.
 *
 * Les modules virtuels `virtual:hypatie-data/*` exposent les URL de ces
 * fichiers. Chargés par `fetch` + `JSON.parse` (bien plus rapide que
 * l'évaluation d'un module JavaScript de plusieurs mégaoctets), ils gardent le
 * paquet JS de l'application à environ 1 Mo. Le catalogue et la banque sont en
 * outre préchargés dans `index.html` et demandés en parallèle au démarrage.
 */
export function dataAssetsPlugin() {
  let root = "";
  let command = "serve";
  let snapshot = null;
  let snapshotPromise = null;
  let jiti = null;

  async function buildSnapshot() {
    const startedAt = Date.now();
    jiti ??= createJiti(import.meta.url, { interopDefault: true });
    const { levels } = await jiti.import(path.join(root, "src/data/source/levels.ts"));
    const examsModule = await jiti.import(path.join(root, "src/data/source/exams.ts"));
    const registry = await jiti.import(path.join(root, "src/data/cahier/registry.ts"));
    const exams = examsModule.buildExams();

    // Les corrigés des sujets embarqués (devoirs type LLG / Henry-IV) ne
    // figurent plus dans le catalogue : ils sont sortis dans un fichier JSON
    // par épreuve, chargé uniquement à la correction.
    const paperSolutions = {};
    const catalogExams = exams.map((exam) => {
      if (!Array.isArray(exam.paper) || exam.paper.length === 0) return exam;
      const solutions = {};
      let hasSolutions = false;
      const paper = exam.paper.map((part) => ({
        ...part,
        questions: part.questions.map((question) => {
          const { solution, ...rest } = question;
          if (typeof solution === "string" && solution.length > 0) {
            solutions[`${part.id}.${question.id}`] = solution;
            hasSolutions = true;
          }
          return rest;
        }),
      }));
      if (hasSolutions) paperSolutions[exam.id] = solutions;
      return { ...exam, paper };
    });

    const assets = new Map();
    const catalogJson = JSON.stringify({
      levels,
      exams: catalogExams,
      legacyExams: examsModule.legacyExams,
      examAliases: examsModule.examAliases,
    });
    const bankJson = JSON.stringify(registry.bankByChapter);
    const catalogFile = `data/catalog-${shortHash(catalogJson)}.json`;
    const bankFile = `data/cahier-bank-${shortHash(bankJson)}.json`;
    assets.set(catalogFile, catalogJson);
    assets.set(bankFile, bankJson);

    const paperSolutionUrls = {};
    let paperSolutionsBytes = 0;
    for (const examId of Object.keys(paperSolutions).sort()) {
      const json = JSON.stringify(paperSolutions[examId]);
      const fileName = `data/paper-solutions-${examId}-${shortHash(json)}.json`;
      assets.set(fileName, json);
      paperSolutionUrls[examId] = `/${fileName}`;
      paperSolutionsBytes += json.length;
    }

    const dataDir = path.join(root, "src/data/cahier/data");
    const chapterNames = fs
      .readdirSync(dataDir)
      .filter((name) => name.endsWith(".ts"))
      .map((name) => name.slice(0, -3))
      .sort();
    const solutionUrls = {};
    let solutionsBytes = 0;
    for (const name of chapterNames) {
      const mod = await jiti.import(path.join(dataDir, `${name}.ts`));
      if (!mod.solutions) throw new Error(`[data-assets] Corrigés introuvables pour ${name}`);
      const json = JSON.stringify(mod.solutions);
      const fileName = `data/cahier-solutions-${name}-${shortHash(json)}.json`;
      assets.set(fileName, json);
      solutionUrls[name] = `/${fileName}`;
      solutionsBytes += json.length;
    }

    const urls = { catalog: `/${catalogFile}`, bank: `/${bankFile}` };
    const modules = new Map([
      ["catalog", `export default ${JSON.stringify(urls.catalog)};`],
      ["bank", `export default ${JSON.stringify(urls.bank)};`],
      ["solutions", `export default ${JSON.stringify(solutionUrls)};`],
      ["paper-solutions", `export default ${JSON.stringify(paperSolutionUrls)};`],
    ]);

    const summary = {
      chapters: chapterNames.length,
      papers: Object.keys(paperSolutions).length,
      files: assets.size,
      catalogMo: +(catalogJson.length / 1048576).toFixed(2),
      bankMo: +(bankJson.length / 1048576).toFixed(2),
      solutionsMo: +(solutionsBytes / 1048576).toFixed(2),
      paperSolutionsMo: +(paperSolutionsBytes / 1048576).toFixed(2),
      ms: Date.now() - startedAt,
    };
    return { assets, modules, urls, summary };
  }

  function ensureSnapshot() {
    if (snapshot) return Promise.resolve(snapshot);
    if (!snapshotPromise) {
      snapshotPromise = buildSnapshot().then((value) => {
        snapshot = value;
        return value;
      });
    }
    return snapshotPromise;
  }

  return {
    name: "hypatie:data-assets",
    enforce: "pre",

    async configResolved(config) {
      root = config.root.replace(/\\/g, "/");
      command = config.command;
      // En développement, les instantanés sont prêts avant la première requête.
      if (command === "serve") await ensureSnapshot();
    },

    async buildStart() {
      const value = await ensureSnapshot();
      if (command === "build") {
        for (const [fileName, json] of value.assets) {
          this.emitFile({ type: "asset", fileName, source: json });
        }
        this.info?.(
          `données JSON : ${value.summary.files} fichiers (catalogue ${value.summary.catalogMo} Mo, banque ${value.summary.bankMo} Mo, corrigés cahier ${value.summary.solutionsMo} Mo, corrigés devoirs ${value.summary.paperSolutionsMo} Mo en ${value.summary.papers} fichiers) en ${value.summary.ms} ms`,
        );
      }
    },

    // Précharge le catalogue et la banque dès l'ouverture de la page, en même
    // temps que le paquet JavaScript : les deux requêtes `fetch` lancées au
    // démarrage réutilisent ces téléchargements.
    async transformIndexHtml() {
      const value = await ensureSnapshot();
      return [
        {
          tag: "link",
          attrs: { rel: "preload", href: value.urls.catalog, as: "fetch", crossorigin: "anonymous" },
          injectTo: "head-prepend",
        },
        {
          tag: "link",
          attrs: { rel: "preload", href: value.urls.bank, as: "fetch", crossorigin: "anonymous" },
          injectTo: "head-prepend",
        },
      ];
    },

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();
        const pathname = decodeURIComponent(req.url.split("?")[0]);
        if (!pathname.startsWith("/data/")) return next();
        const value = await ensureSnapshot();
        const fileName = pathname.slice(1);
        const json = value.assets.get(fileName);
        if (json === undefined) return next();
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        res.end(json);
      });
    },

    resolveId(source) {
      if (!source.startsWith(VIRTUAL_PREFIX)) return null;
      return RESOLVED_PREFIX + source.slice(VIRTUAL_PREFIX.length);
    },

    async load(id) {
      if (!id.startsWith(RESOLVED_PREFIX)) return null;
      const name = id.slice(RESOLVED_PREFIX.length);
      const value = await ensureSnapshot();
      const code = value.modules.get(name);
      if (!code) throw new Error(`[data-assets] Module virtuel inconnu : ${name}`);
      return { code, map: null };
    },
  };
}
