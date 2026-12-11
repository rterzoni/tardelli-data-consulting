import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(200).regex(emailPattern),
  company: z.string().trim().max(160).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(200).optional().default(""),
});

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .validator((data) => enquirySchema.parse(data))
  .handler(async ({ data, context }) => {
    // Honeypot field: real visitors never fill it in.
    if (data.website) {
      return { received: true };
    }

    const base44 = context.getBase44();

    await base44.entities.ContactEnquiry.create({
      name: data.name,
      email: data.email,
      company: data.company || "",
      subject: data.subject || "Website enquiry",
      message: data.message,
      status: "new",
      source: "website",
    });

    return { received: true };
  });