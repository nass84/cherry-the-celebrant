export interface Enquiry {
  name: string;
  email: string;
  eventDate: string;
  eventType: string;
  message: string;
}

export const CONTACT_EMAIL = "cherrythecelebrant@gmail.com";

/** URL of a form service that accepts a JSON POST. Set it in `.env.local`. */
const FORM_URL: string | undefined = import.meta.env.VITE_CONTACT_FORM_URL;

/**
 * Sends the enquiry through the form service and returns true. When no service
 * is set up, opens the visitor's email app with the message filled in and
 * returns false, because nothing has been sent yet.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<boolean> {
  if (FORM_URL) {
    const response = await fetch(FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(enquiry),
    });
    if (!response.ok) throw new Error(`Form service replied ${response.status}`);
    return true;
  }

  const subject = `New Contact Form Submission: ${enquiry.eventType || "General Inquiry"}`;
  const body = [
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Event Type: ${enquiry.eventType || "Not specified"}`,
    `Event Date: ${enquiry.eventDate || "Not specified"}`,
    "",
    enquiry.message,
  ].join("\n");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return false;
}
