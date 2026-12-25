"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ACCESS_CODE, ACCESS_CODE_HALF } from "@/lib/letter-content";

type AccessScreenProps = {
  onUnlock: () => void;
};

function normalizeCode(value: string) {
  return value.replace(/\D/g, "").slice(0, 8);
}

export function AccessScreen({ onUnlock }: AccessScreenProps) {
  const inputId = useId();
  const reduceMotion = useReducedMotion();
  const fillTimers = useRef<number[]>([]);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [helped, setHelped] = useState(false);

  useEffect(() => {
    return () => {
      fillTimers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  function fillHalfDate() {
    fillTimers.current.forEach((timer) => window.clearTimeout(timer));
    fillTimers.current = [];

    if (reduceMotion) {
      setCode(ACCESS_CODE_HALF);
      return;
    }

    setCode("");
    ACCESS_CODE_HALF.split("").forEach((_, index) => {
      const timer = window.setTimeout(
        () => {
          setCode(ACCESS_CODE_HALF.slice(0, index + 1));
        },
        160 * (index + 1),
      );
      fillTimers.current.push(timer);
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (normalizeCode(code) === ACCESS_CODE) {
      setError(false);
      onUnlock();
      return;
    }

    const nextAttempts = failedAttempts + 1;
    setFailedAttempts(nextAttempts);
    setError(true);
    setShakeKey((value) => value + 1);

    if (nextAttempts >= 2) {
      setHelped(true);
      fillHalfDate();
    }
  }

  return (
    <main className="letter-paper flex min-h-dvh flex-col items-center justify-center px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="w-full max-w-[22.5rem] text-center">
        {reduceMotion ? (
          <p className="text-[2.7rem] text-[#8d3b45]" aria-hidden="true">
            ♥
          </p>
        ) : (
          <motion.p
            className="text-[2.7rem] text-[#8d3b45]"
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          >
            ♥
          </motion.p>
        )}

        <h1 className="mt-6 font-[family-name:var(--font-serif)] text-[1.85rem] leading-snug text-[#4a2c2c]">
          Tengo algo especial para vos.
        </h1>

        <motion.form
          key={shakeKey}
          onSubmit={handleSubmit}
          className="mt-8"
          animate={
            error && !reduceMotion ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }
          }
          transition={{ duration: 0.38 }}
        >
          <label htmlFor={inputId} className="sr-only">
            Código de acceso
          </label>
          <motion.input
            id={inputId}
            name="codigo"
            value={code}
            onChange={(event) => {
              fillTimers.current.forEach((timer) => window.clearTimeout(timer));
              fillTimers.current = [];
              setCode(normalizeCode(event.target.value));
              if (error) setError(false);
            }}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            maxLength={8}
            placeholder="DDMMYYYY"
            aria-invalid={error}
            aria-describedby={error ? `${inputId}-error` : `${inputId}-hint`}
            animate={
              helped && !reduceMotion
                ? {
                    boxShadow: [
                      "0 0 0 0 rgba(141,59,69,0)",
                      "0 0 0 4px rgba(141,59,69,0.16)",
                      "0 0 0 0 rgba(141,59,69,0)",
                    ],
                  }
                : undefined
            }
            transition={{ duration: 0.9 }}
            className="h-12 w-full rounded-full border border-[#d8c3ad] bg-[#fffaf3] px-5 text-center text-[1.15rem] tracking-[0.28em] text-[#4a2c2c] outline-none transition-[border-color,box-shadow] placeholder:tracking-[0.18em] placeholder:text-[#b39a88] focus:border-[#8d3b45] focus:shadow-[0_0_0_3px_rgba(141,59,69,0.12)]"
          />

          <AnimatePresence mode="wait">
            {error ? (
              <motion.p
                key={helped ? "error-help" : "error"}
                id={`${inputId}-error`}
                className="mt-3 text-[0.95rem] text-[#8d3b45]"
                role="alert"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.28 }}
              >
                {helped
                  ? "Casi, mi amor. Te dejé la mitad de la fecha."
                  : "Ese no es el código, mi amor. Probá de nuevo."}
              </motion.p>
            ) : null}
          </AnimatePresence>

          <Button
            type="submit"
            className="mt-4 h-12 w-full rounded-full bg-[#8d3b45] text-[1rem] text-[#fff8f2] hover:bg-[#7a313a]"
          >
            Abrir mi regalo
          </Button>
        </motion.form>

        <AnimatePresence mode="wait">
          día
          <motion.p
            key={helped ? "hint-help" : "hint"}
            id={`${inputId}-hint`}
            className="mt-5 text-[0.72rem] leading-relaxed text-[#8a6a58]"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            {helped
              ? "Una ayudita mejor: es una fecha en formato DDMMYYYY. El día y el mes ya están; solo falta el año ;)"
              : "Una ayudita: el código es el día que te hablé por primera vez."}
          </motion.p>
        </AnimatePresence>
      </div>
    </main>
  );
}
