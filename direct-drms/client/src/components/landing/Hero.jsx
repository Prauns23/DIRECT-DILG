import Button from "../UI/Button";
import { landing } from "../../data/landing-content";
import dashboardPreview from "../../assets/images/dashboard-prev.png";
import dilgLogo from "../../assets/images/logo_dilg1.jpg";

export default function Hero() {
  const { titleStart, titleEnd, subtitle } = landing.hero;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="max-w-2xl text-4xl font-bold tracking-tighter">
        {titleStart}{" "}
        <img
          src={dilgLogo}
          alt="DILG seal"
          className="mx-1 inline-block h-[0.95em] w-auto rounded-[12%] align-middle"
        />{" "}
        {titleEnd}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-700">{subtitle}</p>
      <div className="mt-8 flex gap-3">
        <Button to="/login">Get Started</Button>
        <Button to="/guide" variant="outline">
          Video Guide
        </Button>
      </div>

      {/* Stacked Layers; two layers */}
      <div className="relative mt-14 h-142">
        {/* Layer 1 (back): gradient glow */}
        <div
          aria-hidden="true"
          className="preview-glow absolute inset-0 z-0 rounded-2xl"
        />

        {/* Layer 2 (front): preview image, inset so the glow shows around its edges */}
        <div
          className="
        absolute 
        inset-x-5 top-18 bottom-2 z-10 overflow-hidden 
        rounded-2xl bg-sky 
        opacity-81
        "
        >
          <img
            src={dashboardPreview}
            alt="DIRECT dashboard preview"
            className="h-232 w-auto object-cover object-top pl-8
            pb-24
            "
          />
        </div>
      </div>
    </section>
  );
}
