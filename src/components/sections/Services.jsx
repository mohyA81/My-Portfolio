
import { useEffect, useState } from "react";
import { ArrowRight, Activity, Workflow, Layers } from "lucide-react";
import { motion } from "framer-motion";

import SectionTitle from "../ui/SectionTitle";
import Container from "../ui/Container";
import ScrollReveal from "../common/ScrollReveal";
import PricingModal from "../pricing/PricingModal";

const services = [
  {
    id: "data-cleanup",
    number: "01",
    icon: Activity,
    title: "Spreadsheet Cleanup",
    price: 29,
    description:
      "Clean up messy CSV and Excel files, identify data quality issues, and get your data ready for reliable reporting.",
    features: [
      "Duplicate and missing-value detection",
      "Inconsistent format checks",
      "Data cleaning and standardization",
      "Clear data quality report",
    ],
    delivery: "1–2 business days",
    idealFor:
      "Small businesses, consultants, and teams working with spreadsheets.",
    packages: [
      {
        name: "Data Cleanup",
        price: 29,
        description:
          "A practical cleanup and quality check for one CSV or Excel file.",
        features: [
          "One CSV or Excel file (up to 2,000 rows)",
          "Duplicate and missing-value checks",
          "Basic format and consistency checks",
          "Up to 3 agreed cleaning rules",
          "Cleaned file and HTML summary report",
          "Delivery: 1–2 business days",
        ],
      },
    ],
  },
  {
    id: "workflow-automation",
    number: "02",
    icon: Workflow,
    title: "Python Workflow Automation",
    price: 79,
    description:
      "Automate repetitive data tasks with small Python tools that save time and reduce manual work.",
    features: [
      "Automated CSV and Excel processing",
      "File conversion and organization",
      "Recurring report generation",
      "Reusable Python scripts",
    ],
    delivery: "2–4 business days",
    idealFor:
      "Small teams and businesses with repetitive data processing tasks.",
    packages: [
      {
        name: "Task Automation",
        price: 79,
        description:
          "A small Python tool built around one clearly defined repetitive task.",
        features: [
          "One agreed automation workflow",
          "CSV / Excel processing",
          "Reusable Python script",
          "Basic usage instructions",
          "One revision",
          "Delivery: 2–4 business days",
        ],
      },
    ],
  },
  {
    id: "business-data",
    number: "03",
    icon: Layers,
    title: "Business Data Organization",
    price: 59,
    description:
      "Turn scattered business information, customer inquiries, and project data into structured, easy-to-use outputs.",
    features: [
      "Lead classification and organization",
      "Structured data extraction",
      "Product and project catalog processing",
      "HTML reports and showcases",
    ],
    delivery: "2–4 business days",
    idealFor:
      "Agencies, independent consultants, and small service businesses.",
    packages: [
      {
        name: "Data Organization",
        price: 59,
        description:
          "Organize one dataset or inquiry list into a structured, usable format.",
        features: [
          "One agreed input file",
          "Data organization and classification",
          "Structured CSV or JSON output",
          "Basic summary report",
          "One revision",
          "Delivery: 2–4 business days",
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
              subtitle="Practical data and Python solutions to help small businesses save time, organize information, and work more efficiently."
            />

            <div className="grid gap-6 mt-14 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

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
                    <div className="absolute w-56 h-56 transition-all duration-700 rounded-full pointer-events-none -right-24 -top-24 bg-purple-500/10 blur-3xl group-hover:bg-purple-500/15" />

                    <div className="relative flex flex-col flex-1">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center justify-center text-purple-300 border h-14 w-14 rounded-2xl border-purple-400/20 bg-purple-500/10">
                          <Icon size={24} strokeWidth={1.8} />
                        </div>

                        <span className="text-sm font-medium tracking-[0.2em] text-white/25">
                          {service.number}
                        </span>
                      </div>

                      <h3 className="mt-8 text-2xl font-bold tracking-tight text-white">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm font-semibold text-purple-300">
                        From ${service.price}
                        <span className="font-normal text-white/45">
                          {" "} / project
                        </span>
                      </p>

                      <p className="mt-4 text-sm leading-7 text-(--text-muted)">
                        {service.description}
                      </p>

                      <div className="grid gap-3 mt-7">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-3 text-sm text-white/65"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-300" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto">
                        <div className="h-px my-7 bg-white/10" />

                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="flex items-center justify-between w-full px-5 py-4 text-sm font-semibold text-white transition-all duration-300 border rounded-2xl border-white/10 bg-white/5 hover:border-purple-400/30 hover:bg-purple-500/10"
                        >
                          <span>View Service Details</span>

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

            <div className="mt-8 rounded-3xl border border-purple-400/20 bg-purple-500/5 px-6 py-6 text-center backdrop-blur-xl sm:px-8">
              <p className="text-base font-semibold text-white">
                Have a different task in mind?
              </p>

              <p className="mt-2 text-sm leading-6 text-white/55">
                Tell me what you need, and we can discuss a solution that fits
                your workflow.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-purple-300 transition-colors hover:text-purple-200"
              >
                Let's talk
                <ArrowRight size={16} />
              </a>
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
