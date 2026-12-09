import { landing } from "../../data/landing-content";
import gridContainer from "../../assets/SVGs/grid-container.svg";
import clockGuy from "../../assets/illustrations/clock-guy.svg";
import paperTaskWoman from "../../assets/illustrations/paper-task-woman.svg";

// One text block, with the middle part in bold
function Statement({ before, strong, after }) {
  return (
    <p className="max-w-[90%] text-center text-[length:clamp(1.5rem,3.6cqw,2rem)] leading-[1.2] font-light md:max-w-[66%] md:text-left">
      {before}
      <strong className="font-semibold">{strong}</strong>
      {after}
    </p>
  );
}

export default function ProblemSection() {
  const { title, subtitle, statements } = landing.problem;

  return (
    <section className="px-6 pt-21 pb-6 text-navy-section">
      <h2 className="text-center text-3xl font-semibold tracking-tighter">
        {title}
      </h2>
      <p className="mt-2 text-center text-lg font-medium">{subtitle}</p>

      <div className="@container relative mx-auto mt-10 max-w-[883px] md:aspect-[883/813]">
        {/* Cross lines from the grid SVG (desktop only) */}
        <img
          src={gridContainer}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full md:block"
        />

        <div className="relative grid gap-10 md:h-full md:grid-cols-2 md:grid-rows-2 md:gap-0">
          {/* Top-left: clock, sitting on the horizontal line */}
          <div className="flex items-end justify-center">
            <img
              src={clockGuy}
              alt="Illustration of a person turning back a large clock"
              className="block w-[70%] max-w-[291px] md:w-[66.5%] md:max-w-none"
            />
          </div>

          {/* Top-right */}
          <div className="flex items-center justify-center">
            <Statement {...statements[0]} />
          </div>

          {/* Bottom-left */}
          <div className="flex items-center justify-center">
            <Statement {...statements[1]} />
          </div>

          {/* Bottom-right */}
          <div className="flex items-center justify-center">
            <img
              src={paperTaskWoman}
              alt="Illustration of a person working through a stack of documents"
              className="block w-[85%] max-w-[380px] md:w-[87%] md:max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}