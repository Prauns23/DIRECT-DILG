import Button from "../UI/Button";
import { landing } from "../../data/landing-content";
import dashboardPreview from "../../assets/images/dashboard-prev.png";

export default function Hero() {
  const { title, subtitle } = landing.hero;

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="max-w-2xl text-4xl font-bold">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-700">{subtitle}</p>
      <div className="mt-8 flex gap-3">
        <Button to="/login">Get Started</Button>
        <Button to="/guide" variant="outline">
          Video Guide
        </Button>
      </div>

      {/* Dashboard preview: two stacked layers */}
      <div className="relative mt-14 h-134">
        {/* Layer 1 (back): gradient glow */}
        <div
          aria-hidden="true"
          className="preview-glow absolute inset-0 z-0 rounded-2xl"
        />

        {/* Layer 2 (front): preview image, inset so the glow shows around its edges */}
        <div
          className="
        absolute 
        inset-x-5 top-0 bottom-5 z-10 overflow-hidden 
        rounded-2xl bg-sky 
        opacity-45
        min-h-124
        "
        >
          <img
            src={dashboardPreview}
            alt="DIRECT dashboard preview"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
