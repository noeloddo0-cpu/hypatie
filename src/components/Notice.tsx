import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { useNotice } from "../state/AppContext";
import { useMotionTokens, useShouldReduceMotion } from "@animate-ui/react/utils/motion";

/** Message transitoire en bas à droite (rôle status pour les lecteurs d'écran). */
export function NoticeHost() {
  const { notice } = useNotice();
  const reduce = useShouldReduceMotion();
  const tokens = useMotionTokens();

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[90] flex max-w-sm justify-end">
      <AnimatePresence>
        {notice ? (
          <motion.div
            key={notice.id}
            role="status"
            aria-live="polite"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={
              reduce
                ? { opacity: 1, transition: tokens.transition.fade }
                : { opacity: 1, y: 0, scale: 1, transition: tokens.spring.toast }
            }
            exit={
              reduce
                ? { opacity: 0, transition: tokens.transition.dismiss }
                : { opacity: 0, y: 10, scale: 0.96, transition: tokens.transition.dismiss }
            }
            className={[
              "pointer-events-auto flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-[13.5px] font-medium shadow-[var(--shadow-lift)]",
              notice.tone === "error"
                ? "border-bad/30 bg-bad-soft text-bad"
                : notice.tone === "success"
                  ? "border-good/25 bg-good-soft text-good"
                  : "border-cream/10 bg-forest text-cream",
            ].join(" ")}
          >
            <span className="mt-0.5 shrink-0">
              {notice.tone === "error" ? (
                <CircleAlert size={17} />
              ) : notice.tone === "success" ? (
                <CircleCheck size={17} />
              ) : (
                <Info size={17} />
              )}
            </span>
            <span className="leading-snug">{notice.text}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
