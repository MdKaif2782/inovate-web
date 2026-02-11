"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: integrate form submission
    console.log(formState);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="name"
          placeholder="Full Name"
          value={formState.name}
          onChange={handleChange}
          required
          className="rounded-md border-white/10 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-accent-amber"
        />
        <Input
          name="email"
          type="email"
          placeholder="Email"
          value={formState.email}
          onChange={handleChange}
          required
          className="rounded-md border-white/10 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-accent-amber"
        />
        <Input
          name="phone"
          type="tel"
          placeholder="Phone"
          value={formState.phone}
          onChange={handleChange}
          className="rounded-md border-white/10 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-accent-amber"
        />
        <Input
          name="subject"
          placeholder="Subject"
          value={formState.subject}
          onChange={handleChange}
          required
          className="rounded-md border-white/10 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-accent-amber"
        />
      </div>
      <Textarea
        name="message"
        placeholder="Your Message"
        rows={5}
        value={formState.message}
        onChange={handleChange}
        required
        className="rounded-md border-white/10 bg-zinc-900 text-white placeholder:text-zinc-500 focus-visible:ring-accent-amber"
      />
      <Button
        type="submit"
        size="lg"
        className="w-full rounded-md bg-accent-amber px-8 text-sm font-semibold text-white shadow-lg shadow-accent-amber/25 hover:bg-accent-amber-light sm:w-auto"
      >
        Send Message
      </Button>
    </form>
  );
}
