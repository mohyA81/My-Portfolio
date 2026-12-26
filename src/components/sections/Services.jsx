import { useEffect, useState } from "react";
import { ArrowRight, Activity, Layers, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import SectionTitle from "../ui/SectionTitle";
import Container from "../ui/Container";
import ScrollReveal from "../common/ScrollReveal";
import PricingModal from "../pricing/PricingModal";

const services = [
  {
    id: "data-health",
    number: "01",
    icon: Activity,
    title: "Data Health Snapshot",
    description:
      "Automated quality checks for your weekly CSV/Excel reports—catching duplicates, missing values, and anomalies before presentation.",
    features: [
      "Duplicate & missing-value detection",
      "Numeric anomaly & format flags",
      "Clear visual charts & summary",
      "Actionable fix checklist",
    ],
    packages: [
      {
        name: "Starter",
        price: 149,
        featured: true,
        description: "One-time automated check on your weekly report files.",
        features: [
          "CSV / Excel input support",
          "Duplicate & null detection",
          "Schema & format validation",
          "Visual summary report (HTML/PNG)",
          "Delivery: 1–2 business days",
        ],
      },
      {
        name: "With Setup",
        price: 229,
        description: "Includes reusable Python script setup for your team.",
        features: [
          "Everything in Starter",
          "Reusable CLI script",
          "Custom validation rules",
          "Quick usage documentation",
          "Delivery: 2–3 business days",
        ],
      },
    ],
  },
  {
    id: "catalog-showcase",
    number: "02",
    icon: Layers,
    title: "Catalog-to-Showcase Pipeline",
    description:
      "Turn raw project spreadsheets or studio catalogs into clean JSON datasets and minimal, client-ready HTML or PDF showcases.",
    features: [
      "Data cleaning & standardization",
      "Smart tagging & concise summaries",
      "Clean JSON dataset export",
      "Minimal HTML / PDF showcase",
    ],
    packages: [
      {
        name: "Growth",
        price: 299,
        featured: true,
        description: "Complete pipeline from messy spreadsheet to showcase.",
        features: [
          "CSV / Excel normalization",
          "Automated tags & summaries",
          "Structured JSON output",
          "Minimal client-ready HTML showcase",
          "Delivery: 2–4 business days",
        ],
      },
      {
        name: "AI Enhanced",
        price: 399,
        description: "Adds pluggable LLM copywriting and PDF export.",
        features: [
          "Everything in Growth",
          "LLM hook for polished descriptions",
          "Print-ready PDF export",
          "Custom brand color styling",
          "Delivery: 3–5 business days",
        ],
      },
    ],
  },
  {
    id: "lead-triage",
    number: "03",
    icon: Sparkles,
    title: "Lead Triage & AI Inbox Kit",
    description:
      "Automate sorting, field extraction, and reply drafting for incoming client messages and project inquiries.",
    features: [
      "Inquiry classification & priority",
      "Budget, scope & deadline extraction",
      "Missing-info alerts",
      "Ready-to-review reply drafts",
    ],
    packages: [
      {
        name: "Pro",
        price: 499,
        featured: true,
        description: "Lightweight AI workflow for cleaner client intake.",
        features: [
          "Auto-classification of inquiries",
          "Structured field extraction (JSON/CSV)",
          "Missing-details flagging",
          "Human-in-the-loop draft replies",
          "Delivery: 3–5 business days",
        ],
      },
      {
        name: "Full Bundle",
        price: 790,
        description: "All three packages combined with initial sample setup.",
        features: [
          "Data Health Snapshot",
          "Catalog-to-Showcase Pipeline",
          "Lead Triage & AI Inbox Kit",
          "Setup on your sample files",
          "Save $157 vs individual packages",
        ],
      },
    ],
  },
];

function Services() {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    document.body.style.overflow = selectedService ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  return (
    <>
      <section id="services" className="px-6 py-24 sm:py-28 lg:py-32">
        <Container>
          <ScrollReveal>
            <SectionTitle
              title="My Services"
              subtitle="Productized Python, data, and AI packages built to save your team hours of manual work—with fixed pricing and fast delivery."
            />

            <div className="grid gap-6 mt-14 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;
                const startingPrice = service.packages[0].price;

                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                      once: true,
                      amount: 0.2,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                    }}
                    className="group relative flex flex-col overflow-hidden rounded-4xl border border-white/10 bg-white/3 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-purple-400/30 hover:bg-white/4.5 sm:p-8"
                  >
                    {/* Subtle glow */}
                    <div className="absolute w-56 h-56 transition-all duration-700 rounded-full pointer-events-none -right-24 -top-24 bg-purple-500/10 blur-3xl group-hover:bg-purple-500/15" />

                    <div className="relative flex flex-col flex-1">
                      {/* Header */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center justify-center text-purple-300 border h-14 w-14 rounded-2xl border-purple-400/20 bg-purple-500/10">
                          <Icon size={24} strokeWidth={1.8} />
                        </div>

                        <span className="text-sm font-medium tracking-[0.2em] text-white/25">
                          {service.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="mt-8 text-2xl font-bold tracking-tight text-white">
                        {service.title}
                      </h3>

                      {/* Starting Price */}
                      <p className="mt-2 text-sm font-semibold text-purple-300">
                        From ${startingPrice} <span className="font-normal text-white/45">/ one-time</span>
                      </p>

                      {/* Description */}
                      <p className="mt-4 text-sm leading-7 text-(--text-muted)">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="grid gap-3 mt-7">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3 text-sm text-white/65"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-300" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Spacer + Divider */}
                      <div className="mt-auto">
                        <div className="h-px my-7 bg-white/10" />

                        {/* CTA */}
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="flex items-center justify-between w-full px-5 py-4 text-sm font-semibold text-white transition-all duration-300 border rounded-2xl border-white/10 bg-white/5 hover:border-purple-400/30 hover:bg-purple-500/10"
                        >
                          <span>View Pricing</span>

                          <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Bundle Callout */}
            <div className="mt-8 rounded-3xl border border-purple-400/20 bg-purple-500/5 px-6 py-5 text-center backdrop-blur-xl sm:px-8">
              <p className="text-sm text-white/75 sm:text-base">
                <strong className="text-white">Need all three?</strong> Get the complete{" "}
                <span className="text-purple-300 font-semibold">Data &amp; AI Studio Bundle</span>{" "}
                for <strong className="text-white">$790</strong>{" "}
                <span className="text-white/45">(save $157)</span> — includes initial setup on your sample files.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <PricingModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </>
  );
}

export default Services;
