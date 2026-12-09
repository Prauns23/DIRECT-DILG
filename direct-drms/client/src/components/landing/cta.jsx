import { Link } from "react-router-dom";
import { landing } from "../../data/landing-content";
import { MoveRight } from "lucide-react";
import mockup from "../../assets/mockups/mockup-1.png";
import mockupBackground from "../../assets/mockups/mockup-background.svg";

// Stand-in for Figma's "arrow_right_alt" icon

export default function CtaSection() {
  const { title, subtitle, button } = landing.cta;

  return (
    <section className="cta-gradient px-6 py-12 lg:pt-[77px] lg:pb-[106px]">
      <div className="relative mx-auto max-w-[1257px] rounded-[30px] border border-navy-section/25 px-6 py-10 sm:px-10 lg:min-h-[334px] lg:pt-[74px] lg:pb-14 lg:pl-[61px]">
        {/* Text column */}
        <div className="lg:w-[48%] min-[1320px]:w-[704px]">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-navy-card sm:text-4xl lg:text-[40px]">
            {title}
          </h2>
          <p className="mt-6 text-lg tracking-[-0.04em] text-slate-800 sm:text-xl min-[1320px]:text-2xl">
            {subtitle}
          </p>
          <Link
            to="/login"
            className="mt-10 inline-flex h-[63px] items-center gap-2.5 rounded-[14px] bg-navy-button pr-3.5 pl-[18px] text-xl font-normal tracking-[-0.03em] text-white transition hover:bg-navy-light"
          >
            {button}
            <MoveRight size={30} strokeWidth={1.5} />
          </Link>
        </div>

        {/* Laptop: below the text on small screens, overlapping the card's top-right on large ones */}
        <div className="relative mx-auto mt-10 aspect-[578/433] w-full max-w-[578px] lg:absolute lg:top-[-78px] lg:left-[55.29%] lg:mx-0 lg:mt-0 lg:w-[45.98%] lg:max-w-none">
          {/* Layer 1 (back): navy slab */}
          <img
            src={mockupBackground}
            alt=""
            aria-hidden="true"
            className="absolute top-[57.74%] left-[11.76%] h-auto w-[78.46%]"
          />
          {/* Layer 2 (front): laptop */}
          <img
            src={mockup}
            alt="DIRECT dashboard shown on a laptop"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
