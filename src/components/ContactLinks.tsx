'use client';

// Links whose target depends on what the visitor is looking at.
import { useContact } from './ContactProvider';
import { waText, waUrl } from '@/lib/appliances';

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { children: React.ReactNode };

/** WhatsApp link prefilled with the current appliance and issue. */
export function WhatsAppLink({ children, ...props }: LinkProps) {
  const { appliance, issue } = useContact();
  return (
    <a {...props} href={waUrl(waText(appliance, issue))} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

/** Opens the callback overlay; without JavaScript it goes to the contact section instead. */
export function CallbackLink({ children, ...props }: LinkProps) {
  const { openCallback } = useContact();
  return (
    <a
      {...props}
      href="/about/#contact"
      onClick={(e) => {
        e.preventDefault();
        openCallback(e.currentTarget);
      }}
    >
      {children}
    </a>
  );
}
