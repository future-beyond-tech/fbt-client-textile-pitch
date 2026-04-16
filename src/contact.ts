// Single source of truth for contact details. Imported by both the eagerly
// loaded MobileBottomBar and the lazy-loaded FinalCTA section — keeping this
// standalone so the lazy-chunk split is preserved.

export const WHATSAPP_NUMBER = '919600433056'; // +91 96004 33056
export const WHATSAPP_DISPLAY = '+91 96004 33056';
export const EMAIL = 'contact@futurebeyondtech.com';

const WHATSAPP_MSG =
  "Hi FBT, I'm interested in the ₹25,000 Retail Management System proposal. Let's talk.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

// Google Calendar "event edit" URL — Google auto-adds a Meet link on save.
const MEET_TITLE = 'FBT Retail Proposal Call';
const MEET_DETAILS =
  "Walkthrough of the FBT custom Retail Management System proposal (₹25,000, 30-day build). Google Meet link auto-added on save.";
export const SCHEDULE_URL =
  'https://calendar.google.com/calendar/u/0/r/eventedit' +
  `?text=${encodeURIComponent(MEET_TITLE)}` +
  `&add=${encodeURIComponent(EMAIL)}` +
  `&details=${encodeURIComponent(MEET_DETAILS)}`;
