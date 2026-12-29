import { useState } from "react";
import { ArrowUpRight, X, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

// Keep this component's visual classes aligned with the existing Octopus Garden site.
// The Reveal wrapper is implemented locally so this file can be imported independently.
function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const experiences = [
  {
    number: "01",
    subtitle: "Explore the deep blue",
    title: "Scuba Diving",
    description:
      "Discover vibrant reefs and marine life in the extraordinary waters of the Andaman Islands.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85",
    alt: "Scuba diver exploring the underwater world",
  },
  {
    number: "02",
    subtitle: "Your first breath underwater",
    title: "Discover Scuba",
    description:
      "Experience the wonder of diving with guidance designed for first-time explorers.",
    image:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=1200&q=85",
    alt: "Sea turtle swimming above a coral reef",
  },
  {
    number: "03",
    subtitle: "Beyond the ordinary",
    title: "Ocean Adventures",
    description:
      "Immerse yourself in the colors, textures, and calm of the ocean around the islands.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
    alt: "Blue ocean waves",
  },
];

export default function ExploreAndamans() {
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [enquiryForm, setEnquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const closeEnquiry = () => {
    setSelectedExperience(null);
    setEnquiryForm({ name: "", email: "", phone: "" });
  };

  const handleExperienceEnquiry = (event) => {
    event.preventDefault();
    if (!selectedExperience) return;

    const message = [
      "Hi Octopus Garden! I'd like to enquire about an experience.",
      "",
      `Experience: ${selectedExperience.title}`,
      "",
      `Name: ${enquiryForm.name}`,
      `Email: ${enquiryForm.email}`,
      `Phone: ${enquiryForm.phone}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/917695056336?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    closeEnquiry();
  };

  return (
    <>
      <section
        id="experience"
        className="relative scroll-mt-24 bg-[#062633] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ocean to-transparent" />
        <div className="relative mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <Reveal>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.27em] text-sand">
                Explore the Andamans
              </p>
              <h2 className="font-display text-[clamp(3.1rem,5.5vw,6.4rem)] leading-[1.03]">
                Adventures
                <br />
                <span className="italic text-sand">Beneath the Blue.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.12} className="md:justify-self-end">
              <p className="max-w-md text-sm leading-8 text-white/70 sm:text-base">
                From your first breath underwater to exploring breathtaking
                coral reefs, discover unforgettable scuba-diving experiences
                in the Andaman Islands.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
            {experiences.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.12}>
                <article className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0B3440] shadow-2xl shadow-black/10">
                  <div className="image-hover relative aspect-[4/5] overflow-hidden sm:aspect-[5/5] md:aspect-[3/4]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031821] via-[#031821]/15 to-transparent" />
                    <span className="absolute left-6 top-6 text-xs font-semibold tracking-[0.2em] text-white">
                      {item.number} / 03
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-sand">
                        {item.subtitle}
                      </p>
                      <h3 className="font-display text-4xl leading-none sm:text-5xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex min-h-36 items-end justify-between gap-4 p-6 sm:p-8">
                    <p className="max-w-[17rem] text-sm leading-7 text-white/70">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedExperience(item)}
                      aria-label={`Enquire about ${item.title}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand/50 text-sand transition-all duration-300 hover:-translate-y-1 hover:bg-sand hover:text-ocean"
                    >
                      <ArrowUpRight size={19} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selectedExperience && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#02131B]/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEnquiry();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-enquiry-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="relative my-8 w-full max-w-lg rounded-[1.5rem] border border-white/10 bg-[#0A2D39] p-6 text-ivory shadow-2xl shadow-black/40 sm:p-8"
          >
            <button
              type="button"
              onClick={closeEnquiry}
              aria-label="Close enquiry form"
              className="absolute right-5 top-5 rounded-full border border-white/15 p-2 text-white/70 transition-colors hover:border-sand hover:text-sand"
            >
              <X size={18} />
            </button>

            <p className="mb-3 pr-10 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">
              OCTOPUS GARDEN · ENQUIRY
            </p>

            <h3
              id="experience-enquiry-title"
              className="pr-8 font-display text-3xl leading-tight text-ivory"
            >
              {selectedExperience.title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/65">
              Share your details and we'll help you plan your ocean adventure.
            </p>

            <form onSubmit={handleExperienceEnquiry} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="experience-name"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-sand/85"
                >
                  Your name
                </label>
                <input
                  id="experience-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={enquiryForm.name}
                  onChange={(event) =>
                    setEnquiryForm({ ...enquiryForm, name: event.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/15 bg-[#041C27]/70 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-white/35 focus:border-sand"
                />
              </div>

              <div>
                <label
                  htmlFor="experience-email"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-sand/85"
                >
                  Email address
                </label>
                <input
                  id="experience-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={enquiryForm.email}
                  onChange={(event) =>
                    setEnquiryForm({ ...enquiryForm, email: event.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/15 bg-[#041C27]/70 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-white/35 focus:border-sand"
                />
              </div>

              <div>
                <label
                  htmlFor="experience-phone"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-sand/85"
                >
                  Phone number
                </label>
                <input
                  id="experience-phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  value={enquiryForm.phone}
                  onChange={(event) =>
                    setEnquiryForm({ ...enquiryForm, phone: event.target.value })
                  }
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-white/15 bg-[#041C27]/70 px-4 py-3 text-sm text-ivory outline-none transition-colors placeholder:text-white/35 focus:border-sand"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex w-full items-center justify-between rounded-full border border-sand/65 px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-sand transition-colors hover:bg-sand hover:text-[#041C27]"
              >
                Continue to WhatsApp <MessageCircle size={18} />
              </button>
            </form>

            <p className="mt-4 text-center text-[11px] leading-5 text-white/40">
              WhatsApp will open with your enquiry details. Review the message
              before sending.
            </p>
          </motion.div>
        </div>
      )}
    </>
  );
}
