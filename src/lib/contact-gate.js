import { contactChannels } from "@/lib/site-config";

/**
 * Error thrown by the contact server function while the online form is disabled.
 * The message is safe to show to visitors.
 */
export const CONTACT_FORM_DISABLED_MESSAGE = "Online enquiries are not available at the moment.";

/** True only when the owner has switched the online form on (brief section 5). */
export function isContactFormEnabled(channels = contactChannels) {
  return channels.formEnabled === true;
}

/** Throws before any data is touched when the form is disabled. */
export function assertContactFormEnabled(channels = contactChannels) {
  if (!isContactFormEnabled(channels)) {
    throw new Error(CONTACT_FORM_DISABLED_MESSAGE);
  }
}
