"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageSquare, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactFormSchema, ContactFormSchema } from "@/lib/validations";
import { submitContact } from "@/actions/contact";
import { SITE_CONFIG } from "@/constants/site";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setStatus("loading");
    const result = await submitContact(data);
    if (result.success) { setStatus("success"); setMessage(result.message); reset(); }
    else { setStatus("error"); setMessage(result.message); }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-xl mx-auto">Our team is ready to help. Reach out via phone, email, WhatsApp, or the form below.</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Info */}
            <div className="space-y-5">
              {[
                { icon: Phone, title: "Phone", lines: [SITE_CONFIG.phone, "Available Mon–Fri 8AM–6PM PST"], href: `tel:${SITE_CONFIG.phoneRaw}`, color: "blue" },
                { icon: Mail, title: "Email", lines: [SITE_CONFIG.email, "Response within 24 hours"], href: `mailto:${SITE_CONFIG.email}`, color: "blue" },
                { icon: MapPin, title: "Office", lines: [SITE_CONFIG.address.street, `${SITE_CONFIG.address.city}, ${SITE_CONFIG.address.state} ${SITE_CONFIG.address.zip}`], href: "#map", color: "blue" },
                { icon: Clock, title: "Business Hours", lines: [SITE_CONFIG.hours.weekdays, SITE_CONFIG.hours.saturday, SITE_CONFIG.hours.sunday], color: "blue" },
              ].map(({ icon: Icon, title, lines, href, color }) => (
                <div key={title} className={cn("bg-white rounded-2xl p-5 border border-gray-100 shadow-sm", href && "cursor-pointer hover:shadow-md transition-shadow")}>
                  {href ? (
                    <a href={href} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 mb-1">{title}</div>
                        {lines.map((l, i) => <p key={i} className="text-sm text-gray-600">{l}</p>)}
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 mb-1">{title}</div>
                        {lines.map((l, i) => <p key={i} className="text-sm text-gray-600">{l}</p>)}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}?text=Hello%2C%20I%20need%20a%20quote%20for%20auto%20transport.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white rounded-2xl p-5 transition-colors shadow-sm"
              >
                <MessageSquare className="w-6 h-6 flex-shrink-0" />
                <div>
                  <div className="font-bold">Chat on WhatsApp</div>
                  <div className="text-green-100 text-sm">Instant messaging available</div>
                </div>
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>

              {status === "success" ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600">{message}</p>
                  <Button onClick={() => setStatus("idle")} variant="outline" className="mt-5">Send Another</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <input {...register("honeypot")} type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-1.5 block">Full Name *</Label>
                      <Input id="name" placeholder="John Doe" {...register("name")} className={cn("h-11", errors.name && "border-red-400")} />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1.5 block">Email Address *</Label>
                      <Input id="email" type="email" placeholder="john@example.com" {...register("email")} className={cn("h-11", errors.email && "border-red-400")} />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-1.5 block">Phone Number (Optional)</Label>
                      <Input id="phone" type="tel" placeholder="(555) 000-0000" {...register("phone")} className="h-11" />
                    </div>
                    <div>
                      <Label htmlFor="subject" className="text-sm font-medium text-gray-700 mb-1.5 block">Subject *</Label>
                      <Input id="subject" placeholder="Auto Transport Inquiry" {...register("subject")} className={cn("h-11", errors.subject && "border-red-400")} />
                      {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject.message}</p>}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-sm font-medium text-gray-700 mb-1.5 block">Message *</Label>
                    <Textarea id="message" placeholder="Tell us about your vehicle and shipping needs..." rows={5} {...register("message")} className={cn("resize-none", errors.message && "border-red-400")} />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                  </div>
                  <AnimatePresence>
                    {status === "error" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
                        <AlertCircle className="w-5 h-5 text-red-500" />
                        <p className="text-sm text-red-700">{message}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <Button type="submit" disabled={status === "loading"} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold">
                    {status === "loading" ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Sending...</> : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Map */}
          <div id="map" className="mt-10 max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-sm border border-gray-200 h-80 bg-gray-100 flex items-center justify-center">
            <p className="text-gray-400 text-sm">Google Maps embed — configure with your Google Maps API key</p>
          </div>
        </div>
      </section>
    </>
  );
}
