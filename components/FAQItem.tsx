"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItemProps {
  value: string;
  question: string;
  answer: string;
}

export default function FAQItem({ value, question, answer }: FAQItemProps) {
  return (
    <AccordionItem
      value={value}
      className="border-b border-white/5 px-0"
    >
      <AccordionTrigger className="py-5 text-left text-base font-medium text-white hover:text-accent-amber hover:no-underline">
        {question}
      </AccordionTrigger>
      <AccordionContent className="pb-5 text-sm leading-relaxed text-zinc-400">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}

interface FAQSectionProps {
  items: { question: string; answer: string }[];
}

export function FAQSection({ items }: FAQSectionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, index) => (
        <FAQItem
          key={index}
          value={`faq-${index}`}
          question={item.question}
          answer={item.answer}
        />
      ))}
    </Accordion>
  );
}
