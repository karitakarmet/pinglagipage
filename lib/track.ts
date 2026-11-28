import { sendGTMEvent } from '@next/third-parties/google';

// Pushes events to the GTM dataLayer. Google Ads conversion tags in GTM
// (container GTM-TRQSTNNH) fire on these custom events:
//   generate_lead – call-back form sent successfully
//   phone_click   – a tel: link was clicked
//   email_click   – a mailto: link was clicked
export function track(event: 'generate_lead' | 'phone_click' | 'email_click', params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  sendGTMEvent({ event, ...params });
}
