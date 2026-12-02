"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional(),
  subject: z.string().min(3, "Please enter a subject"),
  message: z.string().min(10, "Please write a message"),
});

type FormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(contactSchema) as any,
    defaultValues: { name: "", phone: "", email: "", subject: "", message: "" } as FormValues,
  });

  const onSubmit = (data: FormValues) => {
    setSending(true);
    const message = `Hello Better Future Farm,\n\nI have a message from your website.\n\nName: ${data.name}\nPhone: ${data.phone}\n${data.email ? `Email: ${data.email}\n` : ""}Subject: ${data.subject}\n\nMessage:\n${data.message}\n\nThank you.`;
    const url = getWhatsAppUrl(message);
      if (url) {
        window.open(url, "_blank");
        setSubmitted(true);
      }
    setSending(false);
  };

  if (submitted) {
    return (
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-brand-fresh/10 flex items-center justify-center mx-auto mb-6">
          <Send className="size-10 text-brand-fresh" />
        </div>
        <h1 className="text-3xl font-bold text-charcoal mb-3">Message Ready</h1>
        <p className="text-muted-foreground mb-6">
          WhatsApp has opened with your message prefilled. Please press{" "}
          <span className="font-medium">Send</span> in WhatsApp to submit it to
          Better Future Farm.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <h2 className="text-lg font-bold text-charcoal mb-5">Send Us a Message</h2>
      <p className="text-sm text-muted-foreground mb-8">
        Your message will be sent through WhatsApp. No information is stored on
        this website.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <Label className="font-medium text-charcoal">Full Name</Label>
          <Input
            {...register("name")}
            placeholder="e.g. Jane Umuhoza"
            className="rounded-lg"
          />
          {errors.name && (
            <span className="text-xs text-destructive">{errors.name.message}</span>
          )}
        </div>
        <div className="space-y-4">
          <Label className="font-medium text-charcoal">Phone</Label>
          <Input
            {...register("phone")}
            placeholder="e.g. 0788123456"
            className="rounded-lg"
          />
          {errors.phone && (
            <span className="text-xs text-destructive">{errors.phone.message}</span>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <Label className="font-medium text-charcoal">Email</Label>
        <Input
          {...register("email")}
          placeholder="e.g. jane@example.com"
          className="rounded-lg"
        />
        {errors.email && (
          <span className="text-xs text-destructive">{errors.email.message}</span>
        )}
      </div>

      <div className="space-y-4">
        <Label className="font-medium text-charcoal">Subject</Label>
        <Input
          {...register("subject")}
          placeholder="Product enquiry, order, farm visit…"
          className="rounded-lg"
        />
        {errors.subject && (
          <span className="text-xs text-destructive">{errors.subject.message}</span>
        )}
      </div>

      <div className="space-y-4">
        <Label className="font-medium text-charcoal">Message</Label>
        <Textarea
          {...register("message")}
          placeholder="Tell us about what you need…"
          className="rounded-lg min-h-[160px]"
        />
        {errors.message && (
          <span className="text-xs text-destructive">{errors.message.message}</span>
        )}
      </div>

      <p className="text-xs text-muted-foreground mt-4">
        We do not store your message on a server. Opening WhatsApp only
        prepares the message; you press Send to submit it.
      </p>

      <Button
        type="submit"
        disabled={sending}
        className="w-full py-3.5 text-lg bg-brand-forest text-warm-white hover:bg-brand-fresh transition-colors disabled:opacity-60"
      >
        {sending ? "Opening WhatsApp…" : "Send Message via WhatsApp"}
        <Send className="size-4 ml-2" />
      </Button>
    </form>
  );
}
