import { useId } from "react";
import * as RadioGroupPrimitive from "@animate-ui/react/primitives/radix-ui/radio-group";
import * as CheckboxPrimitive from "@animate-ui/react/primitives/radix-ui/checkbox";
import { Check } from "lucide-react";
import type { Exercise, ExerciseType } from "../data/types";
import { InlineMath } from "./MathText";
import { cn, formatNumberFr } from "../lib/utils";

export type AnswerStatus = "idle" | "correct" | "wrong";

const LETTERS = "ABCDEFGH";

export function isAnswerEmpty(exercise: Exercise, value: string): boolean {
  if (exercise.type === "qcm" || exercise.type === "multi") return value.trim() === "";
  return value.trim() === "";
}

function parseMulti(value: string): number[] {
  if (!value.trim()) return [];
  return value
    .split(/[,;\s]+/)
    .map((v) => Number(v))
    .filter((n) => Number.isInteger(n) && n >= 0);
}

function expectedIndices(exercise: Exercise): number[] {
  if (exercise.answer.type === "qcm" || exercise.answer.type === "multi") return exercise.answer.correct;
  return [];
}

/** Réponse attendue, lisible, quand l'élève s'est trompé. */
export function ExpectedAnswer({ exercise }: { exercise: Exercise }) {
  const spec = exercise.answer;
  if ((spec.type === "qcm" || spec.type === "multi") && exercise.options) {
    return (
      <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
        {spec.correct.map((idx, k) => (
          <span key={idx} className="inline-flex items-center gap-1">
            <span className="font-mono text-[11.5px] font-bold">{LETTERS[idx] ?? idx + 1}.</span>
            <InlineMath text={exercise.options?.[idx] ?? ""} />
            {k < spec.correct.length - 1 ? <span className="ml-1 text-ink-2">·</span> : null}
          </span>
        ))}
      </span>
    );
  }
  if (spec.type === "numeric") {
    return <code className="inline-code">{formatNumberFr(spec.value, 6)}</code>;
  }
  if (spec.type === "expression") {
    return <code className="inline-code">{spec.expected}</code>;
  }
  if (spec.type === "short") {
    return <span className="font-medium">{spec.accepted[0]}</span>;
  }
  return null;
}

const PLACEHOLDERS: Record<ExerciseType, string> = {
  qcm: "",
  multi: "",
  numeric: "ex. : 3/2, sqrt(2), 1,25…",
  expression: "ex. : (x-1)(x+3), 2x/(x^2+1)…",
  short: "Ta réponse…",
};

const HELP: Partial<Record<ExerciseType, string>> = {
  numeric: "Nombre, fraction (3/2) ou expression (sqrt(2), pi…). La virgule décimale est acceptée ; une valeur approchée juste à 10⁻³ près convient.",
  expression: "Variable x · ^ pour les puissances · sqrt(...) pour la racine carrée · * facultatif (2x ou 2*x). Toute forme équivalente est acceptée.",
  short: "Un mot ou une expression courte ; majuscules et accents sont ignorés.",
};

export interface AnswerInputProps {
  exercise: Exercise;
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  /** Renseigné après correction pour colorer le choix de l'élève. */
  status?: AnswerStatus;
  autoFocus?: boolean;
}

export function AnswerInput({ exercise, value, onChange, disabled, status = "idle", autoFocus }: AnswerInputProps) {
  const groupId = useId();
  const options = exercise.options ?? [];

  if (exercise.type === "qcm") {
    const selected = value === "" ? null : Number(value);
    const correct = expectedIndices(exercise);
    return (
      <div>
        <RadioGroupPrimitive.Root
          value={selected === null ? "" : value}
          onValueChange={onChange}
          disabled={disabled}
          aria-label="Choisis une réponse"
          className="flex flex-col gap-2"
        >
          {options.map((option, i) => {
            const isSelected = selected === i;
            const isRight = disabled && status === "wrong" && correct.includes(i);
            return (
              <RadioGroupPrimitive.Item
                key={i}
                value={String(i)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-2xl border border-rule bg-white/75 px-4 py-3 text-left text-[15px] leading-snug text-ink",
                  "transition-colors duration-150 hover:border-rule-strong hover:bg-white data-[state=checked]:border-pine data-[state=checked]:bg-pine-soft/70",
                  "disabled:opacity-100",
                  disabled && !isSelected && !isRight && "opacity-65",
                  isSelected && status === "correct" && "border-good bg-good-soft hover:border-good",
                  isSelected && status === "wrong" && "border-bad bg-bad-soft hover:border-bad",
                  isRight && "border-pine-mid bg-pine-soft/50",
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-rule-strong bg-paper-2 transition-colors duration-150",
                    "group-data-[state=checked]:border-pine",
                    isRight && "border-pine-mid",
                    isSelected && status === "correct" && "border-good",
                    isSelected && status === "wrong" && "border-bad",
                  )}
                >
                  <RadioGroupPrimitive.Indicator
                    className={cn(
                      "block h-2.5 w-2.5 rounded-full bg-pine",
                      isSelected && status === "correct" && "bg-good",
                      isSelected && status === "wrong" && "bg-bad",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "w-6 shrink-0 font-mono text-[12px] font-bold",
                    isSelected ? "text-pine-deep" : "text-muted",
                    isSelected && status === "correct" && "text-good",
                    isSelected && status === "wrong" && "text-bad",
                  )}
                >
                  {LETTERS[i] ?? i + 1}.
                </span>
                <span className="min-w-0 flex-1">
                  <InlineMath text={option} />
                </span>
                {isRight ? (
                  <span className="shrink-0 rounded-full bg-pine-solid px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-cream">
                    Attendu
                  </span>
                ) : null}
              </RadioGroupPrimitive.Item>
            );
          })}
        </RadioGroupPrimitive.Root>
        <p className="mt-2.5 text-[12.5px] text-muted">Une seule réponse est correcte.</p>
      </div>
    );
  }

  if (exercise.type === "multi") {
    const selected = parseMulti(value);
    const correct = expectedIndices(exercise);
    const toggle = (index: number, checked: boolean) => {
      const next = checked ? [...selected, index] : selected.filter((n) => n !== index);
      const unique = Array.from(new Set(next)).sort((a, b) => a - b);
      onChange(unique.join(","));
    };
    return (
      <div>
        <div className="flex flex-col gap-2" role="group" aria-label="Coche les bonnes réponses">
          {options.map((option, i) => {
            const isChecked = selected.includes(i);
            const isRight = disabled && status === "wrong" && correct.includes(i);
            return (
              <label
                key={i}
                htmlFor={`${groupId}-${i}`}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl border border-rule bg-white/75 px-4 py-3 text-[15px] leading-snug text-ink transition-colors duration-150",
                  !disabled && "hover:border-rule-strong hover:bg-white",
                  isChecked && "border-pine bg-pine-soft/70",
                  disabled && !isChecked && !isRight && "opacity-65",
                  isChecked && status === "correct" && "border-good bg-good-soft",
                  isChecked && status === "wrong" && "border-bad bg-bad-soft",
                  isRight && "border-pine-mid bg-pine-soft/50",
                  disabled && "cursor-default",
                )}
              >
                <CheckboxPrimitive.Root
                  id={`${groupId}-${i}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => toggle(i, checked === true)}
                  disabled={disabled}
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-[1.5px] border-rule-strong bg-paper-2 text-cream transition-colors duration-150",
                    "data-[state=checked]:border-pine data-[state=checked]:bg-pine-solid disabled:opacity-100",
                    isRight && "border-pine-mid",
                    isChecked && status === "correct" && "border-good bg-good-solid",
                    isChecked && status === "wrong" && "border-bad bg-bad-solid",
                  )}
                >
                  <CheckboxPrimitive.Indicator className="flex items-center justify-center">
                    <Check size={13} strokeWidth={3.4} />
                  </CheckboxPrimitive.Indicator>
                </CheckboxPrimitive.Root>
                <span
                  className={cn(
                    "w-6 shrink-0 font-mono text-[12px] font-bold",
                    isChecked ? "text-pine-deep" : "text-muted",
                    isChecked && status === "correct" && "text-good",
                    isChecked && status === "wrong" && "text-bad",
                  )}
                >
                  {LETTERS[i] ?? i + 1}.
                </span>
                <span className="min-w-0 flex-1">
                  <InlineMath text={option} />
                </span>
                {isRight ? (
                  <span className="shrink-0 rounded-full bg-pine-solid px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-cream">
                    Attendue
                  </span>
                ) : null}
              </label>
            );
          })}
        </div>
        <p className="mt-2.5 text-[12.5px] text-muted">Plusieurs réponses peuvent être correctes ; il faut cocher exactement les bonnes.</p>
      </div>
    );
  }

  const help = HELP[exercise.type];
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        autoFocus={autoFocus}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        inputMode={exercise.type === "numeric" ? "decimal" : "text"}
        placeholder={PLACEHOLDERS[exercise.type]}
        aria-label="Ta réponse"
        className={cn(
          "field field-mono !text-[16px]",
          status === "correct" && "!border-good !bg-good-soft/60 !shadow-none",
          status === "wrong" && "!border-bad !bg-bad-soft/60 !shadow-none",
        )}
      />
      {help ? <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">{help}</p> : null}
    </div>
  );
}

/** Rend une réponse enregistrée de façon lisible (copies d'examen, bilan). */
export function StoredAnswer({ exercise, value }: { exercise: Exercise; value: string }) {
  if (!value.trim()) return <span className="italic text-muted">Sans réponse</span>;
  if ((exercise.type === "qcm" || exercise.type === "multi") && exercise.options) {
    const indices = exercise.type === "qcm" ? [Number(value)] : parseMulti(value);
    return (
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {indices.map((idx, k) => (
          <span key={`${idx}-${k}`} className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-white/70 px-2 py-1">
            <span className="font-mono text-[11.5px] font-bold text-pine-deep">{LETTERS[idx] ?? idx + 1}.</span>
            <InlineMath text={exercise.options?.[idx] ?? ""} />
          </span>
        ))}
      </span>
    );
  }
  return <code className="inline-code whitespace-pre-wrap">{value}</code>;
}
