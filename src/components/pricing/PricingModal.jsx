
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X, Clock, ArrowRight } from "lucide-react";

function PricingModal({ service, onClose }) {
  useEffect(() => {
    if (!service) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [service, onClose]);

  const packageDetails = service?.packages?.[0];

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="fixed inset-0 z-100 flex items-center justify-center px-4 py-5 sm:px-6 sm:py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pricing-title"
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0d0b18]/95 shadow-2xl shadow-purple-950/30 backdrop-blur-2xl sm:rounded-4xl"
          >
            <div className="flex items-start justify-between gap-5 border-b border-white/10 px-5 py-5 sm:px-8 sm:py-7">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
                  Service Details
                </p>

                <h3
                  id="pricing-title"
                  className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {service.title}
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-(--text-muted)">
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <div className="rounded-3xl border border-purple-400/30 bg-purple-500/8 p-6">
                <p className="text-sm font-medium text-purple-300">
                  Starting price
                </p>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight text-white">
                    ${service.price}
                  </span>

                  <span className="text-sm text-white/40">
                    / project
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-white/55">
                  <Clock size={16} className="text-purple-300" />
                  Delivery: {service.delivery}
                </div>
              </div>

              <div className="mt-7">
                <h4 className="text-base font-semibold text-white">
                  What's included
                </h4>

                <ul className="mt-4 space-y-3">
                  {packageDetails.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-white/70"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/10">
                        <Check
                          size={13}
                          className="text-purple-300"
                          strokeWidth={2.5}
                        />
                      </span>

                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <h4 className="text-sm font-semibold text-white">
                  Ideal for
                </h4>

                <p className="mt-2 text-sm leading-6 text-white/55">
                  {service.idealFor}
                </p>
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-purple-500 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-900/20 transition-all hover:bg-purple-400"
              >
                Discuss Your Project
                <ArrowRight size={17} />
              </a>

              <p className="mt-4 text-center text-xs leading-5 text-white/35">
                Final pricing depends on the scope and complexity of your task.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PricingModal;
