export type ContactProjectType = "web" | "mobile" | "desktop" | "saas" | "other";

/** Body sent by the homepage contact form. */
export interface ContactRequest {
  name: string;
  email: string;
  /** One or more selected project types (at least one). */
  projectTypes: ContactProjectType[];
  message: string;
}

/** Expected response from the contact endpoint. */
export interface ContactResponse {
  success: boolean;
  message?: string;
}
