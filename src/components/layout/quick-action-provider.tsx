"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { QuickActionModals } from "@/components/quick-actions/quick-action-modals";
import {
  QUICK_ACTION_ROUTES,
  type QuickActionId,
} from "@/lib/quick-actions";

interface QuickActionContextValue {
  activeAction: QuickActionId | null;
  trigger: (id: QuickActionId) => void;
  close: () => void;
}

const QuickActionContext = createContext<QuickActionContextValue | null>(null);

export function QuickActionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [activeAction, setActiveAction] = useState<QuickActionId | null>(null);

  const trigger = useCallback(
    (id: QuickActionId) => {
      setActiveAction(id);
      router.push(QUICK_ACTION_ROUTES[id]);
    },
    [router]
  );

  const close = useCallback(() => setActiveAction(null), []);

  return (
    <QuickActionContext.Provider value={{ activeAction, trigger, close }}>
      {children}
      <QuickActionModals action={activeAction} onClose={close} />
    </QuickActionContext.Provider>
  );
}

export function useQuickActions() {
  const ctx = useContext(QuickActionContext);
  if (!ctx) {
    throw new Error("useQuickActions must be used within QuickActionProvider");
  }
  return ctx;
}
