import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertContactFormEnabled } from "@/lib/contact-gate";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(200).regex(emailPattern),
  company: z.string().trim().max(160).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(200).optional().default(""),
});

/**
 * Public contact form submission.
 * Gated server-side: while the form is disabled (default, see contactChannels in site-config.js)
 * the handler refuses every call before validating input or touching Base44, so calling the
 * endpoint directly cannot create records. Direct SDK writes are blocked separately by the
 * admin-only create rule in base44/entities/ContactEnquiry.jsonc.
 * Before enabling: an approved, restricted ingestion path, rate limiting and a monitored
 * notification workflow are required (docs/TARDELLI_WEBSITE_V1_IMPLEMENTATION_BRIEF.md §5).
 */
export const submitContactEnquiry = createServerFn({ method: "POST" })
  .validator((data) => {
    assertContactFormEnabled();
    return enquirySchema.parse(data);
  })
  .handler(async ({ data, context }) => {
    assertContactFormEnabled();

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
    });

    return { received: true };
  });
