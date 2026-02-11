import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import ProcessStep from "@/components/ProcessStep";
import { FAQSection } from "@/components/FAQItem";
import PricingCard from "@/components/PricingCard";
import TestimonialCard from "@/components/TestimonialCard";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import SectionBackground from "@/components/SectionBackground";
import SectionReveal from "@/components/SectionReveal";
import {
  Globe,
  Smartphone,
  Palette,
  PenTool,
  Landmark,
  BrainCircuit,
  ShieldCheck,
  Building2,
} from "lucide-react";

/* ─── Data ─── */

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom, responsive websites built with the latest technologies to drive engagement and conversions.",
  },
  {
    icon: Smartphone,
    title: "Apps & Software",
    description:
      "Native and cross-platform applications designed for performance, scalability, and great UX.",
  },
  {
    icon: Palette,
    title: "UI/UX Designing",
    description:
      "User-centered design that delivers intuitive, delightful experiences across all touchpoints.",
  },
  {
    icon: PenTool,
    title: "Graphics Designing",
    description:
      "Stunning visual assets — from branding to marketing materials — that make your brand stand out.",
  },
  {
    icon: Landmark,
    title: "Banking Solution",
    description:
      "Secure, compliant fintech solutions for modern banking and financial services.",
  },
  {
    icon: BrainCircuit,
    title: "AI Technology",
    description:
      "Intelligent automation and machine learning solutions that unlock data-driven insights.",
  },
  {
    icon: ShieldCheck,
    title: "AML Advisory",
    description:
      "Anti-money laundering compliance consulting to protect your business and reputation.",
  },
  {
    icon: Building2,
    title: "Company Profile",
    description:
      "Professional company profiles that showcase your brand story, values, and achievements.",
  },
];

const projects = [
  {
    title: "FinTech Dashboard",
    description: "A modern banking analytics dashboard with real-time data visualization.",
    image: "/images/placeholder.svg",
  },
  {
    title: "E-Commerce Platform",
    description: "Full-stack online retail solution with payment integration and inventory management.",
    image: "/images/placeholder.svg",
  },
  {
    title: "Healthcare App",
    description: "Patient management mobile app with appointment scheduling and telemedicine.",
    image: "/images/placeholder.svg",
  },
  {
    title: "AI Analytics Tool",
    description: "Machine learning powered business intelligence platform for enterprise clients.",
    image: "/images/placeholder.svg",
  },
  {
    title: "Brand Identity System",
    description: "Complete visual identity redesign for a Fortune 500 technology company.",
    image: "/images/placeholder.svg",
  },
];

const processSteps = [
  {
    title: "Goal Alignment Session",
    description:
      "We start by understanding your vision, objectives, and target audience to map a clear strategy.",
  },
  {
    title: "Design Flow Assessment",
    description:
      "Our team evaluates user flows and information architecture to build intuitive interfaces.",
  },
  {
    title: "Experience Strategy Plan",
    description:
      "We craft a comprehensive UX strategy aligned with your brand goals and user expectations.",
  },
  {
    title: "Brand Growth Engagement",
    description:
      "Strategic design and development to amplify your brand presence and accelerate growth.",
  },
  {
    title: "Launch & Performance Tune-Up",
    description:
      "We deploy, monitor, and optimize to ensure peak performance from day one and beyond.",
  },
];

const faqItems = [
  {
    question: "How Long Does a Design Project Take?",
    answer:
      "Timelines vary by scope. A typical branding project takes 4–6 weeks, a website 6–10 weeks, and a full app 12–16 weeks. We provide detailed timelines during the proposal phase.",
  },
  {
    question: "What is covered in it?",
    answer:
      "Our projects include research, strategy, design, development, testing, and deployment. We also provide post-launch support and documentation.",
  },
  {
    question: "How Much Does a Design Project Cost at Your Agency?",
    answer:
      "Costs depend on complexity and deliverables. We offer transparent pricing with our Basic ($499), Premium ($1100), and Custom packages. Contact us for a detailed quote.",
  },
  {
    question: "Is Innovate a start-up friendly company?",
    answer:
      "Absolutely! We love working with startups. Our flexible packages and agile approach make us the perfect partner for early-stage companies looking to build fast.",
  },
  {
    question: "What design tools do you use?",
    answer:
      "Our team works with industry-standard tools including Figma, Adobe Creative Suite, Sketch, and specialized prototyping tools like Framer and Principle.",
  },
  {
    question: "Do you create WordPress e-commerce sites, and develop apps?",
    answer:
      "Yes! We build WordPress/WooCommerce sites as well as custom e-commerce solutions. For apps, we develop native iOS/Android and cross-platform solutions using React Native and Flutter.",
  },
];

const pricingPlans = [
  {
    name: "Basic",
    price: "$499",
    description: "Perfect for startups and small projects",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO setup",
      "Contact form integration",
      "1 round of revisions",
      "2 weeks delivery",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$1100",
    description: "Ideal for growing businesses",
    features: [
      "Up to 15 pages",
      "Custom UI/UX design",
      "Advanced SEO & analytics",
      "CMS integration",
      "3 rounds of revisions",
      "Priority support",
      "4 weeks delivery",
    ],
    cta: "Get Started",
    highlighted: true,
  },
  {
    name: "Custom",
    price: "Custom Quote",
    description: "Enterprise-grade solutions",
    features: [
      "Unlimited pages",
      "Full-stack development",
      "AI/ML integrations",
      "Dedicated project manager",
      "Unlimited revisions",
      "24/7 premium support",
      "Custom timeline",
    ],
    cta: "Talk to Us",
    highlighted: false,
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechVentures",
    text: "Innovate transformed our digital presence completely. Their attention to detail and creative approach exceeded all expectations.",
    image: "/images/placeholder.svg",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "CTO, FinanceHub",
    text: "The banking solution they built for us is rock-solid and compliant. Incredibly professional team to work with.",
    image: "/images/placeholder.svg",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, StyleCo",
    text: "Their UI/UX design work doubled our conversion rates. I can't recommend them enough for any design needs.",
    image: "/images/placeholder.svg",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Founder, StartupX",
    text: "As a startup, budget was tight. Innovate delivered a world-class MVP within our constraints. Exceptional value.",
    image: "/images/placeholder.svg",
    rating: 4,
  },
  {
    name: "Lisa Thompson",
    role: "Product Manager, HealthPlus",
    text: "The healthcare app they developed streamlined our patient management. Users love the intuitive interface.",
    image: "/images/placeholder.svg",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Director, RetailMax",
    text: "Our e-commerce platform saw a 150% increase in sales after the redesign. Truly remarkable results.",
    image: "/images/placeholder.svg",
    rating: 5,
  },
];

/* ─── Page ─── */

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />

      {/* Hero */}
      <Hero />

      {/* ──── Services ──── */}
      <section id="services" className="relative overflow-hidden py-24">
        <SectionBackground variant="ember" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <SectionReveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                What We Offer
              </p>
              <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                We Shape Your Ideas into Reality
              </h2>
            </div>
          </SectionReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.08}>
                <ServiceCard icon={s.icon} title={s.title} description={s.description} />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Portfolio ──── */}
      <section id="portfolio" className="relative overflow-hidden py-24">
        <SectionBackground variant="nebula" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <SectionReveal>
            <div className="mb-14 max-w-2xl">
              <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                Our Portfolio
              </p>
              <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                View Our Past Work
              </h2>
            </div>
          </SectionReveal>
          <SectionReveal direction="right">
            <div className="scrollbar-hide -mx-4 flex gap-6 overflow-x-auto px-4 pb-4">
              {projects.map((p) => (
                <ProjectCard key={p.title} title={p.title} description={p.description} image={p.image} />
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ──── Process ──── */}
      <section id="process" className="relative overflow-hidden py-24">
        <SectionBackground variant="grid" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <SectionReveal direction="left">
              <div>
                <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                  How We Work
                </p>
                <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Our Process – Built for Action
                </h2>
                <p className="mt-4 text-zinc-400">
                  A battle-tested framework that turns your vision into reality, step by step.
                </p>
              </div>
            </SectionReveal>
            <div>
              {processSteps.map((step, i) => (
                <SectionReveal key={step.title} delay={i * 0.1} direction="right">
                  <ProcessStep
                    number={i + 1}
                    title={step.title}
                    description={step.description}
                  />
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──── FAQ ──── */}
      <section id="faq" className="relative overflow-hidden py-24">
        <SectionBackground variant="minimal" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 md:px-8">
          <SectionReveal>
            <div className="mb-14 text-center">
              <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                FAQ
              </p>
              <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your Questions Answered!
              </h2>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <FAQSection items={faqItems} />
          </SectionReveal>
        </div>
      </section>

      {/* ──── Pricing ──── */}
      <section id="pricing" className="relative overflow-hidden py-24">
        <SectionBackground variant="aurora" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <SectionReveal>
            <div className="mb-14 text-center">
              <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                Pricing
              </p>
              <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Unbeatable Value, Unmatched Quality
              </h2>
            </div>
          </SectionReveal>
          <div className="grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan, i) => (
              <SectionReveal key={plan.name} delay={i * 0.12}>
                <PricingCard
                  name={plan.name}
                  price={plan.price}
                  description={plan.description}
                  features={plan.features}
                  cta={plan.cta}
                  highlighted={plan.highlighted}
                />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Testimonials ──── */}
      <section id="testimonials" className="relative overflow-hidden py-24">
        <SectionBackground variant="nebula" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <SectionReveal>
            <div className="mb-14 text-center">
              <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                Testimonials
              </p>
              <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                What Our Clients Say
              </h2>
            </div>
          </SectionReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <SectionReveal key={t.name} delay={i * 0.08}>
                <TestimonialCard
                  name={t.name}
                  role={t.role}
                  text={t.text}
                  image={t.image}
                  rating={t.rating}
                />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Contact ──── */}
      <section id="contact" className="relative overflow-hidden py-24">
        <SectionBackground variant="ember" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <SectionReveal direction="left">
              <div>
                <p className="text-glow-sm mb-2 text-sm font-medium uppercase tracking-widest text-accent-amber">
                  Get In Touch
                </p>
                <h2 className="text-glow text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Reach Out to Us
                </h2>
                <p className="mt-4 text-zinc-400">
                  Have a project in mind? Fill out the form and our team will get back to you
                  within 24 hours.
                </p>
                <div className="mt-8 space-y-4 text-sm text-zinc-400">
                  <p>📧 info@innovate.com</p>
                  <p>📞 +1 (555) 123-4567</p>
                  <p>📍 123 Innovation Drive, Suite 100, San Francisco, CA 94107</p>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal direction="right" delay={0.15}>
              <ContactForm />
            </SectionReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
