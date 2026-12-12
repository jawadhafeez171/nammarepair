'use client';

import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { bySlug } from '@/lib/appliances';

type Selection = { appliance?: string; issue?: string };
type ContactState = {
  /** Appliance and issue known on this page; prefill WhatsApp messages and the callback form. */
  appliance?: string;
  issue?: string;
  setSelection: (s: Selection) => void;
  callbackOpen: boolean;
  /** True when the dialog opened by itself (the timed prompt), not from a click. */
  callbackAuto: boolean;
  openCallback: (trigger?: HTMLElement | null) => void;
  closeCallback: () => void;
  callbackOpener: React.RefObject<HTMLElement | null>;
};

const ContactContext = createContext<ContactState | null>(null);

// The timed callback prompt: once per browser session, after this long on the site.
const PROMPT_DELAY_MS = 6_000;
const PROMPT_KEY = 'nr-callback-prompted';
// Pages that already show the callback form, or where a prompt would get in the way.
const NO_PROMPT = ['/request-a-visit/', '/service-coverage/', '/privacy-policy/'];

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Appliance pages imply their appliance; the visit form can override it.
  const pageAppliance = bySlug[pathname.replace(/\//g, '')]?.id;
  const [selection, setSelectionState] = useState<Selection & { path?: string }>({});
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [callbackAuto, setCallbackAuto] = useState(false);
  const callbackOpener = useRef<HTMLElement | null>(null);

  const setSelection = useCallback((s: Selection) => setSelectionState({ ...s, path: pathname }), [pathname]);
  // A selection made on another page doesn't carry over.
  const current = selection.path === pathname ? selection : {};

  // Pop the callback form up once per session, unless the visitor has already opened it,
  // is typing in a form, or has a menu or dialog open. If they're busy, try again shortly.
  useEffect(() => {
    if (NO_PROMPT.includes(pathname) || callbackOpen) return;
    let done = false;
    try {
      done = sessionStorage.getItem(PROMPT_KEY) === '1';
    } catch {}
    if (done) return;
    let timer: ReturnType<typeof setTimeout>;
    const attempt = () => {
      const active = document.activeElement;
      const busy =
        document.hidden ||
        active?.matches('input, textarea, select, [contenteditable="true"]') ||
        document.querySelector('dialog[open], [aria-expanded="true"]');
      if (busy) {
        timer = setTimeout(attempt, 8_000);
        return;
      }
      try {
        sessionStorage.setItem(PROMPT_KEY, '1');
      } catch {}
      callbackOpener.current = active instanceof HTMLElement && active !== document.body ? active : null;
      setCallbackAuto(true);
      setCallbackOpen(true);
    };
    timer = setTimeout(attempt, PROMPT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname, callbackOpen]);

  const value = useMemo<ContactState>(
    () => ({
      appliance: current.appliance ?? pageAppliance,
      issue: current.issue,
      setSelection,
      callbackOpen,
      callbackAuto,
      openCallback: (trigger) => {
        callbackOpener.current = trigger ?? null;
        // Opened on purpose: no need to prompt later in this session.
        try {
          sessionStorage.setItem(PROMPT_KEY, '1');
        } catch {}
        setCallbackAuto(false);
        setCallbackOpen(true);
      },
      closeCallback: () => setCallbackOpen(false),
      callbackOpener,
    }),
    [current.appliance, current.issue, pageAppliance, setSelection, callbackOpen, callbackAuto]
  );

  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error('useContact must be used inside <ContactProvider>');
  return ctx;
}
