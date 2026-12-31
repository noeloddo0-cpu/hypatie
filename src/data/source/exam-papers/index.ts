import type { Exam } from "../../types";
import { grand2de1 } from "./grand-2de-1";
import { grand2de2 } from "./grand-2de-2";
import { grand1re1 } from "./grand-1re-1";
import { grand1re2 } from "./grand-1re-2";
import { grand1re3 } from "./grand-1re-3";
import { grandTle1 } from "./grand-tle-1";
import { grandTle2 } from "./grand-tle-2";
import { grandTle3 } from "./grand-tle-3";
import { grandExp1 } from "./grand-exp-1";
import { grandExp2 } from "./grand-exp-2";

/**
 * Les dix devoirs type LLG / Henry-IV : sujets embarqués (un énoncé par
 * exercice, plusieurs questions notées séparément), à 20 points.
 */
export const paperExams: Exam[] = [
  grand2de1,
  grand2de2,
  grand1re1,
  grand1re2,
  grand1re3,
  grandTle1,
  grandTle2,
  grandTle3,
  grandExp1,
  grandExp2,
];
