"use server";

import { quoteFormSchema } from "@/lib/validations";
import { ActionResult } from "@/types";
import { SITE_CONFIG } from "@/constants/site";

export async function submitQuote(
  formData: unknown
): Promise<ActionResult> {
  try {
    const parsed = quoteFormSchema.safeParse(formData);

    if (!parsed.success) {
      return {
        success: false,
        message: "Please fix the errors and try again.",
        errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
    }

    const data = parsed.data;

    // Honeypot check
    if (data.honeypot) {
      return { success: true, message: "Thank you! We will be in touch soon." };
    }

    const vehicleInfo = `${data.vehicleYear} ${data.vehicleMake} ${data.vehicleModel}`;
    const fullName = `${data.firstName} ${data.lastName}`;

    const whatsappMessage = encodeURIComponent(
      `🚗 *NEW QUOTE REQUEST*\n\n` +
        `👤 *Name:* ${fullName}\n` +
        `📞 *Phone:* ${data.phone}\n` +
        `📧 *Email:* ${data.email}\n` +
        `🚘 *Vehicle:* ${vehicleInfo}\n` +
        `⚙️ *Running:* ${data.runningCondition}\n` +
        `📍 *Pickup ZIP:* ${data.pickupZip}\n` +
        `📍 *Delivery ZIP:* ${data.deliveryZip}\n` +
        `🚛 *Transport Type:* ${data.transportType}\n` +
        `💬 *Message:* ${data.message || "None"}\n` +
        `✅ *SMS Consent:* ${data.smsConsent ? "Yes" : "No"}`
    );

    // Send WhatsApp notification
    const waNumber = SITE_CONFIG.whatsapp.replace(/\D/g, "");
    const waApiUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${whatsappMessage}`;

    // In production, use WhatsApp Business API or Twilio here
    // For now, we log the URL and handle via email
    console.log("WhatsApp notification URL:", waApiUrl);

    // Send email notification (requires RESEND_API_KEY env variable)
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: `Champion Shipping <noreply@championshippinglogistics.com>`,
        to: [SITE_CONFIG.email],
        subject: `New Quote Request – ${fullName} – ${vehicleInfo}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h2 style="color: #1e3a5f; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">🚗 New Quote Request</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Name:</td><td style="padding: 8px;">${fullName}</td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold; color: #374151;">Phone:</td><td style="padding: 8px;"><a href="tel:${data.phone}">${data.phone}</a></td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Email:</td><td style="padding: 8px;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold; color: #374151;">Vehicle:</td><td style="padding: 8px;">${vehicleInfo}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Running:</td><td style="padding: 8px;">${data.runningCondition}</td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold; color: #374151;">Pickup ZIP:</td><td style="padding: 8px;">${data.pickupZip}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Delivery ZIP:</td><td style="padding: 8px;">${data.deliveryZip}</td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold; color: #374151;">Transport Type:</td><td style="padding: 8px;">${data.transportType}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #374151;">Message:</td><td style="padding: 8px;">${data.message || "—"}</td></tr>
              <tr style="background: #f9fafb;"><td style="padding: 8px; font-weight: bold; color: #374151;">SMS Consent:</td><td style="padding: 8px;">${data.smsConsent ? "✅ Yes" : "❌ No"}</td></tr>
            </table>
            <p style="margin-top: 20px; color: #6b7280; font-size: 12px;">Submitted at ${new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" })} PST</p>
          </div>
        `,
      });

      // Send confirmation to customer
      await resend.emails.send({
        from: `Champion Shipping Logistics <info@championshippinglogistics.com>`,
        to: [data.email],
        subject: `Your Quote Request Has Been Received – Champion Shipping Logistics`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #2563eb; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0;">Champion Shipping Logistics LLC</h1>
            </div>
            <div style="border: 1px solid #e5e7eb; border-top: none; padding: 30px; border-radius: 0 0 8px 8px;">
              <h2 style="color: #1e3a5f;">Hi ${data.firstName}, your quote request is received!</h2>
              <p style="color: #374151;">Thank you for choosing Champion Shipping Logistics. Our team will review your request and contact you within <strong>1–2 business hours</strong> with a competitive quote.</p>
              <div style="background: #f0f9ff; border: 1px solid #bae6fd; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #0369a1; margin: 0 0 10px;">Your Request Summary:</h3>
                <p style="margin: 5px 0;"><strong>Vehicle:</strong> ${vehicleInfo}</p>
                <p style="margin: 5px 0;"><strong>Pickup ZIP:</strong> ${data.pickupZip}</p>
                <p style="margin: 5px 0;"><strong>Delivery ZIP:</strong> ${data.deliveryZip}</p>
                <p style="margin: 5px 0;"><strong>Transport Type:</strong> ${data.transportType}</p>
              </div>
              <p style="color: #374151;">Have questions? Call us at <a href="tel:${SITE_CONFIG.phone}" style="color: #2563eb;">${SITE_CONFIG.phone}</a></p>
              <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">You received this email because you submitted a quote request at ${SITE_CONFIG.url}. Reply STOP to unsubscribe from SMS communications.</p>
            </div>
          </div>
        `,
      });
    }

    return {
      success: true,
      message:
        "Your quote request has been submitted! Our team will contact you within 1–2 business hours.",
    };
  } catch (error) {
    console.error("Quote submission error:", error);
    return {
      success: false,
      message: "Something went wrong. Please call us directly or try again.",
    };
  }
}
