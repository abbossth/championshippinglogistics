"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2, AlertCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { quoteFormSchema, QuoteFormSchema } from "@/lib/validations";
import { submitQuote } from "@/actions/quote";
import { TRANSPORT_TYPES, RUNNING_CONDITIONS } from "@/constants/site";
import { cn } from "@/lib/utils";

interface QuoteFormProps {
  compact?: boolean;
  className?: string;
}

export default function QuoteForm({ compact = false, className }: QuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<QuoteFormSchema>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: { smsConsent: false },
  });

  const onSubmit = async (data: QuoteFormSchema) => {
    setStatus("loading");
    try {
      const result = await submitQuote(data);
      if (result.success) {
        setStatus("success");
        setMessage(result.message);
        reset();
      } else {
        setStatus("error");
        setMessage(result.message);
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please call us directly.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn("flex flex-col items-center justify-center text-center p-8 min-h-[300px]", className)}
      >
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Quote Request Submitted!</h3>
        <p className="text-gray-600 mb-6 max-w-sm">{message}</p>
        <Button onClick={() => setStatus("idle")} variant="outline" className="font-semibold">
          Submit Another Quote
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-5", className)} noValidate>
      {/* Honeypot */}
      <input {...register("honeypot")} type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {/* Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName" className="text-sm font-medium text-gray-700 mb-1.5 block">
            First Name <span className="text-red-500">*</span>
          </Label>
          <Input id="firstName" placeholder="John" {...register("firstName")} className={cn("h-11", errors.firstName && "border-red-400 focus-visible:ring-red-400")} />
          {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
          <Label htmlFor="lastName" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Last Name <span className="text-red-500">*</span>
          </Label>
          <Input id="lastName" placeholder="Doe" {...register("lastName")} className={cn("h-11", errors.lastName && "border-red-400 focus-visible:ring-red-400")} />
          {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
        </div>
      </div>

      {/* Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Email Address <span className="text-red-500">*</span>
          </Label>
          <Input id="email" type="email" placeholder="john@example.com" {...register("email")} className={cn("h-11", errors.email && "border-red-400 focus-visible:ring-red-400")} />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Phone Number <span className="text-red-500">*</span>
          </Label>
          <Input id="phone" type="tel" placeholder="(555) 000-0000" {...register("phone")} className={cn("h-11", errors.phone && "border-red-400 focus-visible:ring-red-400")} />
          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      {/* ZIPs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="pickupZip" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Pickup ZIP Code <span className="text-red-500">*</span>
          </Label>
          <Input id="pickupZip" placeholder="90001" maxLength={5} {...register("pickupZip")} className={cn("h-11", errors.pickupZip && "border-red-400 focus-visible:ring-red-400")} />
          {errors.pickupZip && <p className="text-xs text-red-500 mt-1">{errors.pickupZip.message}</p>}
        </div>
        <div>
          <Label htmlFor="deliveryZip" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Delivery ZIP Code <span className="text-red-500">*</span>
          </Label>
          <Input id="deliveryZip" placeholder="10001" maxLength={5} {...register("deliveryZip")} className={cn("h-11", errors.deliveryZip && "border-red-400 focus-visible:ring-red-400")} />
          {errors.deliveryZip && <p className="text-xs text-red-500 mt-1">{errors.deliveryZip.message}</p>}
        </div>
      </div>

      {/* Vehicle */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label htmlFor="vehicleYear" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Year <span className="text-red-500">*</span>
          </Label>
          <Input id="vehicleYear" placeholder="2020" maxLength={4} {...register("vehicleYear")} className={cn("h-11", errors.vehicleYear && "border-red-400 focus-visible:ring-red-400")} />
          {errors.vehicleYear && <p className="text-xs text-red-500 mt-1">{errors.vehicleYear.message}</p>}
        </div>
        <div>
          <Label htmlFor="vehicleMake" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Make <span className="text-red-500">*</span>
          </Label>
          <Input id="vehicleMake" placeholder="Toyota" {...register("vehicleMake")} className={cn("h-11", errors.vehicleMake && "border-red-400 focus-visible:ring-red-400")} />
          {errors.vehicleMake && <p className="text-xs text-red-500 mt-1">{errors.vehicleMake.message}</p>}
        </div>
        <div>
          <Label htmlFor="vehicleModel" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Model <span className="text-red-500">*</span>
          </Label>
          <Input id="vehicleModel" placeholder="Camry" {...register("vehicleModel")} className={cn("h-11", errors.vehicleModel && "border-red-400 focus-visible:ring-red-400")} />
          {errors.vehicleModel && <p className="text-xs text-red-500 mt-1">{errors.vehicleModel.message}</p>}
        </div>
      </div>

      {/* Running Condition & Transport Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
            Running Condition <span className="text-red-500">*</span>
          </Label>
          <Select onValueChange={(v) => setValue("runningCondition", v as QuoteFormSchema["runningCondition"], { shouldValidate: true })}>
            <SelectTrigger className={cn("h-11", errors.runningCondition && "border-red-400")}>
              <SelectValue placeholder="Select condition" />
            </SelectTrigger>
            <SelectContent>
              {RUNNING_CONDITIONS.map((c) => (
                <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.runningCondition && <p className="text-xs text-red-500 mt-1">{errors.runningCondition.message}</p>}
        </div>
        <div>
          <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
            Transport Type <span className="text-red-500">*</span>
          </Label>
          <Select onValueChange={(v) => setValue("transportType", v as QuoteFormSchema["transportType"], { shouldValidate: true })}>
            <SelectTrigger className={cn("h-11", errors.transportType && "border-red-400")}>
              <SelectValue placeholder="Select transport type" />
            </SelectTrigger>
            <SelectContent>
              {TRANSPORT_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.transportType && <p className="text-xs text-red-500 mt-1">{errors.transportType.message}</p>}
        </div>
      </div>

      {/* Message */}
      {!compact && (
        <div>
          <Label htmlFor="message" className="text-sm font-medium text-gray-700 mb-1.5 block">
            Additional Notes (Optional)
          </Label>
          <Textarea id="message" placeholder="Any special instructions or questions..." rows={3} {...register("message")} className="resize-none" />
        </div>
      )}

      {/* SMS Consent */}
      <div className={cn("flex items-start gap-3 p-4 rounded-xl border", errors.smsConsent ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50")}>
        <input
          id="smsConsent"
          type="checkbox"
          {...register("smsConsent")}
          className="mt-0.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer flex-shrink-0"
        />
        <Label htmlFor="smsConsent" className="text-xs text-gray-600 leading-relaxed cursor-pointer">
          <span className="text-red-500">*</span> I agree to receive SMS and email updates from Champion Shipping Logistics LLC regarding my transportation request. Message and data rates may apply. Reply STOP to opt out.{" "}
          <a href="/sms-terms" className="text-blue-600 hover:underline">SMS Terms</a> |{" "}
          <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a>
        </Label>
      </div>
      {errors.smsConsent && <p className="text-xs text-red-500 -mt-3">{errors.smsConsent.message}</p>}

      {/* Error Alert */}
      <AnimatePresence>
        {status === "error" && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-sm text-red-700">{message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" disabled={status === "loading"} className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg hover:shadow-xl transition-all rounded-xl">
        {status === "loading" ? (
          <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Submitting...</>
        ) : (
          <><span>Get My Free Quote</span><ChevronRight className="w-5 h-5 ml-1" /></>
        )}
      </Button>
      <p className="text-center text-xs text-gray-500">🔒 Your information is secure and never sold to third parties.</p>
    </form>
  );
}
