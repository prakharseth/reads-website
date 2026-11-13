import { contact } from "@/lib/site";

export type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function buildContactMailto(message: ContactMessage): string {
  const subject = message.subject.trim() || `Message from ${message.name.trim()}`;
  const body = [
    `Name: ${message.name.trim()}`,
    `Email: ${message.email.trim()}`,
    `Phone: ${message.phone.trim() || "Not provided"}`,
    "",
    message.message.trim(),
  ].join("\n");

  return `mailto:${contact.email}?${new URLSearchParams({ subject, body })}`;
}