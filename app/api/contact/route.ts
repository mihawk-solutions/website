import { handleContactRequest } from "@/features/home/server/handleContactRequest";

/** Contact form endpoint: validates the message and emails it to the owner through Resend. */
export async function POST(request: Request) {
  return handleContactRequest(request);
}
