import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import { MOTION } from "@/config/motion";
import { StatusCheck } from "./StatusCheck";
import type { FormStatusProps } from "./types";

const ENTER = { initial: { opacity: 0, y: -8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } };
const TIMING = { duration: MOTION.duration.fast, ease: MOTION.ease };

/**
 * Success and error banners, sliding in and out. The success region is always mounted so screen
 * readers announce it; the error banner is a live alert while it is shown.
 */
export function FormStatus({ status }: FormStatusProps) {
  const t = useTranslations("contact");

  return (
    <div className="col-span-full -mt-4 has-[p]:mt-0">
      <div role="status" aria-live="polite">
        <AnimatePresence initial={false}>
          {status === "success" && (
            <m.p
              key="success"
              {...ENTER}
              transition={TIMING}
              className="flex items-start gap-2.5 rounded-[10px] border border-success px-4 py-3 text-sm font-semibold text-success"
            >
              <StatusCheck />
              {t("success")}
            </m.p>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence initial={false}>
        {status === "error" && (
          <m.p
            key="error"
            role="alert"
            {...ENTER}
            transition={TIMING}
            className="rounded-[10px] border border-danger px-4 py-3 text-sm font-semibold text-danger"
          >
            {t("error")}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}
