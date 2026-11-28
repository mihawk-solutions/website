import { buildWhatsAppUrl } from "../utils/phone";
import { OWNER_CONTENT } from "./owner-content";

/** wa.me link, or null while the phone is still a placeholder. Language-neutral. */
export const WHATSAPP_URL = buildWhatsAppUrl(OWNER_CONTENT.contact.phone);
