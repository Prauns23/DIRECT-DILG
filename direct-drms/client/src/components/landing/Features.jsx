import { landing } from "../../data/landing-content";
import FolderIllustration from "./FolderIllustration";
import scaleUp from "../../assets/SVGs/scale-tool-up.svg";
import scaleDown from "../../assets/SVGs/scale-tool-down.svg";

export default function Features() {
  const { title, subtitle, quote, items } = landing.offer;

  return (
    <section className="bg-navy-section pt-15 pb-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-3xl font-semibold tracking-tighter">
          {title}
        </h2>
        <p className="mt-2 text-center text-lg font-normal text-white/70">
          {subtitle}
        </p>

        <div className="mt-16 grid items-end gap-10 md:grid-cols-[526fr_673fr] md:gap-15">
          {/* Left: interactive folder */}
          <FolderIllustration
            onSelect={(no) => console.log("open modal for feature", no)}
          />

          {/* Right: feature cards */}
          <div className="space-y-6">
            {items.map((item) => (
              <div
                key={item.no}
                className="flex min-h-[124px] items-center gap-5 rounded-xl bg-navy-card px-5 py-4 sm:gap-10 sm:px-8"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-2xl font-semibold text-navy sm:h-18 sm:w-18 sm:text-3xl">
                  {item.no}
                </span>
                <div>
                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-base text-white/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote styled like a text selection, with the scale-tool handles */}
        <div className="relative mx-auto mt-26 w-fit">
          {/* Left handle: triangle on top */}
          <img
            src={scaleUp}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-[6.27px] -left-[5.4px] h-[55px] w-[15px]"
          />

          <p className="flex min-h-[48.5px] items-center bg-brand-blue-300/30 px-2 text-xl font-medium tracking-tight">
            “{quote}”
          </p>

          {/* Right handle: triangle at the bottom */}
          <img
            src={scaleDown}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-[6.3px] -bottom-[6.27px] h-[55px] w-[15px]"
          />
        </div>
      </div>
    </section>
  );
}
