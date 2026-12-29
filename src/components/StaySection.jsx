import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

const rooms = Array.from({length: 6}, (_, index) => ({
  id: index + 1,
  image: `/images/room${index + 1}.jpeg`,
}));

const whatsappUrl =
  "https://wa.me/917695056336?text=" +
  encodeURIComponent(
    "Hi Octopus Garden! I would like to enquire about accommodation at Havelock Island."
  );

export default function StaySection() {
  const [activeImage, setActiveImage] = useState(0);
  const [selected, setSelected] = useState(null);

  const closeGallery = () => setSelected(null);
  const showNext = () => setActiveImage((current) => (current + 1) % rooms.length);
  const showPrevious = () => setActiveImage((current) => (current - 1 + rooms.length) % rooms.length);
  const next = () => setSelected((current) => (current + 1) % rooms.length);
  const previous = () => setSelected((current) => (current - 1 + rooms.length) % rooms.length);

  useEffect(() => {
    if (selected === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <>
      <section id="stay" className="relative isolate scroll-mt-24 overflow-hidden bg-[#082B36] px-5 py-20 text-[#F5F2EA] sm:px-8 lg:px-12 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#56B8C8]/10 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[460px] w-[460px] rounded-full bg-[#D5C19A]/10 blur-[120px]" />

        <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left: accommodation image carousel */}
          <div className="min-w-0">
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#123B47] shadow-2xl shadow-black/20">
              <button
                type="button"
                onClick={() => setSelected(activeImage)}
                aria-label={`Open accommodation photo ${activeImage + 1} in gallery`}
                className="block aspect-[4/3] w-full cursor-zoom-in overflow-hidden text-left sm:aspect-[5/4] lg:aspect-[4/3]"
              >
                <img
                  key={rooms[activeImage].id}
                  src={rooms[activeImage].image}
                  alt={`Octopus Garden accommodation photo ${activeImage + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </button>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#031821]/75 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between sm:bottom-6 sm:left-6 sm:right-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E4CCA0]">Island Living</p>
                  <p className="mt-1 text-sm font-medium text-white">Explore our stay</p>
                </div>
                <span className="rounded-full border border-white/50 px-3 py-2 text-xs font-semibold tracking-wider text-white">{String(activeImage + 1).padStart(2, "0")} / 06</span>
              </div>
              <button type="button" onClick={showPrevious} aria-label="Previous accommodation image" className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#031821]/55 text-white backdrop-blur-sm transition hover:bg-[#D5C19A] hover:text-[#071F2B] sm:left-5 sm:h-12 sm:w-12">
                <ChevronLeft size={22} />
              </button>
              <button type="button" onClick={showNext} aria-label="Next accommodation image" className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#031821]/55 text-white backdrop-blur-sm transition hover:bg-[#D5C19A] hover:text-[#071F2B] sm:right-5 sm:h-12 sm:w-12">
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2" aria-label="Choose accommodation image">
              {rooms.map((room, index) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show accommodation image ${index + 1}`}
                  aria-current={activeImage === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeImage === index ? "w-8 bg-[#D5C19A]" : "w-1.5 bg-white/35 hover:bg-white/70"}`}
                />
              ))}
              <button type="button" onClick={() => setSelected(activeImage)} className="ml-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/65 transition hover:text-[#D5C19A]">View gallery</button>
            </div>
          </div>

          {/* Right: section copy and enquiry */}
          <div className="flex flex-col items-start py-2 lg:py-8">
            <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.24em] text-[#E4CCA0]">Octopus Garden · Island Living</p>
            <h2 className="max-w-xl font-display text-[clamp(3rem,5.4vw,5.6rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#F5F2EA]">
              Stay a Little <span className="text-[#D5C19A]">Longer.</span>
            </h2>
            <div className="mt-7 h-px w-16 bg-[#D5C19A]/80" />
            <p className="mt-7 max-w-lg text-[15px] leading-8 text-white/80 sm:text-base sm:leading-8">
              Slow mornings, ocean air, and a place to unwind. Discover the quieter side of island life at Octopus Garden, Havelock Island.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/65">
              Settle into the easy rhythm of the island, surrounded by warm natural textures and the calm of a slower stay.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#D5C19A] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#071F2B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5F0E6] hover:shadow-xl">
              Enquire About Your Stay <ArrowUpRight size={18} />
            </a>
            <p className="mt-5 text-xs leading-6 text-white/45">Have a question about your dates or room? Get in touch and we’ll be happy to help.</p>
          </div>
        </div>
      </section>

      {selected !== null && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Stay photo gallery" className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#031821]/95 p-4 backdrop-blur-xl" onClick={closeGallery}>
          <button type="button" aria-label="Close gallery" onClick={(event) => { event.stopPropagation(); closeGallery(); }} className="absolute right-5 top-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white transition-colors hover:bg-white/30"><X size={26} /></button>
          <button type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); previous(); }} className="absolute left-3 z-50 rounded-full border border-white/20 bg-white/20 p-3 text-white transition-colors hover:bg-white/30 sm:left-8"><ChevronLeft size={26} /></button>
          <img src={rooms[selected].image} alt={`Octopus Garden stay photo ${selected + 1}`} onClick={(event) => event.stopPropagation()} className="max-h-[80vh] max-w-[85vw] rounded-xl object-contain shadow-2xl" />
          <button type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); next(); }} className="absolute right-3 z-50 rounded-full border border-white/20 bg-white/20 p-3 text-white transition-colors hover:bg-white/30 sm:right-8"><ChevronRight size={26} /></button>
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5C19A]">Octopus Garden · Stay</p>
            <p className="mt-2 text-xs tracking-widest text-white/70">{selected + 1} / {rooms.length}</p>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
