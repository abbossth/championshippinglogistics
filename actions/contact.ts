"use server";

import { contactFormSchema } from "@/lib/validations";
import { ActionResult } from "@/types";
import { SITE_CONFIG } from "@/constants/site";

export async function submitContact(formData: unknown): Promise<ActionResult> {
  try {
    const parsed = contactFormSchema.safeParse(formData);

    if (!parsed.success) {
      return {
        success: false,
        message: "Please fix the errors and try again.",
        errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const data = parsed.data;

    if (data.honeypot) {
      return { success: true, message: "Thank you for reaching out!" };
    }

    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: `Champion Shipping <noreply@championshippinglogistics.com>`,
        to: [SITE_CONFIG.email],
        subject: `Contact Form: ${data.subject} – from ${data.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h2 style="color: #1e3a5f; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">📩 New Contact Form Submission</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${data.name}</td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
              <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${data.phone || "—"}</td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold;">Subject:</td><td style="padding: 8px;">${data.subject}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; vertical-align: top;">Message:</td><td style="padding: 8px;">${data.message}</td></tr>
            </table>
            <p style="margin-top: 20px; color: #6b7280; font-size: 12px;">Submitted at ${new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" })} PST</p>
          </div>
        `,
      });
    }

    return {
      success: true,
      message: "Your message has been sent! We'll get back to you within 24 hours.",
    };
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      success: false,
      message: "Something went wrong. Please call us directly or try again.",
    };
  }
}
