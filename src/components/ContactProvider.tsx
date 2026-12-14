'use client';

import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { bySlug } from '@/lib/appliances';

type Selection = { appliance?: string; issue?: string };
type ContactState = {
  /** Appliance and issue known on this page; prefill WhatsApp messages and the callback form. */
  appliance?: string;
  issue?: string;
  setSelection: (s: Selection) => void;
  callbackOpen: boolean;
  openCallback: (trigger?: HTMLElement | null) => void;
  closeCallback: () => void;
  callbackOpener: React.RefObject<HTMLElement | null>;
};

const ContactContext = createContext<ContactState | null>(null);


export function ContactProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Appliance pages imply their appliance; the visit form can override it.
  const pageAppliance = bySlug[pathname.replace(/\//g, '')]?.id;
  const [selection, setSelectionState] = useState<Selection & { path?: string }>({});
  const [callbackOpen, setCallbackOpen] = useState(false);
  const callbackOpener = useRef<HTMLElement | null>(null);

  const setSelection = useCallback((s: Selection) => setSelectionState({ ...s, path: pathname }), [pathname]);
  // A selection made on another page doesn't carry over.
  const current = selection.path === pathname ? selection : {};

  const value = useMemo<ContactState>(
    () => ({
      appliance: current.appliance ?? pageAppliance,
      issue: current.issue,
      setSelection,
      callbackOpen,
      openCallback: (trigger) => {
        callbackOpener.current = trigger ?? null;
        setCallbackOpen(true);
      },
      closeCallback: () => setCallbackOpen(false),
      callbackOpener,
    }),
    [current.appliance, current.issue, pageAppliance, setSelection, callbackOpen]
  );

  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error('useContact must be used inside <ContactProvider>');
  return ctx;
}
