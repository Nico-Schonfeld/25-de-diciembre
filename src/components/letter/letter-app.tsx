"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AccessScreen } from "@/components/letter/access-screen";
import { LetterExperience } from "@/components/letter/letter-experience";

const STORAGE_KEY = "ceci-letter-unlocked-at";
const LEGACY_STORAGE_KEY = "ceci-letter-unlocked";
const UNLOCK_TTL_MS = 30 * 60 * 1000;

function readUnlockTimestamp() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  const unlockedAt = Number(raw);
  return Number.isFinite(unlockedAt) ? unlockedAt : null;
}

function isUnlockValid(unlockedAt: number | null) {
  return unlockedAt !== null && Date.now() - unlockedAt < UNLOCK_TTL_MS;
}

function clearUnlock() {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(LEGACY_STORAGE_KEY);
}

function getInitialUnlocked() {
  sessionStorage.removeItem(LEGACY_STORAGE_KEY);
  const unlockedAt = readUnlockTimestamp();

  if (isUnlockValid(unlockedAt)) return true;
  if (unlockedAt !== null) clearUnlock();
  return false;
}

export function LetterApp() {
  const reduceMotion = useReducedMotion();
  const [unlocked, setUnlocked] = useState(getInitialUnlocked);

  function handleUnlock() {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    setUnlocked(true);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  useEffect(() => {
    if (!unlocked) return;

    function lockIfExpired() {
      if (isUnlockValid(readUnlockTimestamp())) return;
      clearUnlock();
      setUnlocked(false);
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    const unlockedAt = readUnlockTimestamp();
    const remaining = unlockedAt
      ? Math.max(UNLOCK_TTL_MS - (Date.now() - unlockedAt), 0)
      : 0;
    const timeoutId = window.setTimeout(lockIfExpired, remaining);

    window.addEventListener("focus", lockIfExpired);
    document.addEventListener("visibilitychange", lockIfExpired);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("focus", lockIfExpired);
      document.removeEventListener("visibilitychange", lockIfExpired);
    };
  }, [unlocked]);

  return (
    <AnimatePresence mode="wait">
      {unlocked ? (
        <motion.div
          key="letter"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <LetterExperience />
        </motion.div>
      ) : (
        <motion.div
          key="access"
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <AccessScreen onUnlock={handleUnlock} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
