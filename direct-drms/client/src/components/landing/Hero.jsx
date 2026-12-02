import Button from "../UI/Button";
import { landing } from "../../data/landing-content";

export default function Hero() {
  const { title, subtitle } = landing.hero;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="max-w-2xl text-4xl font-bold">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-700">{subtitle}</p>
      <div className="mt-8 flex gap-3">
        <Button to="/login">Get Started</Button>
        <Button to="/guide" variant="outline">
          Video Guide
        </Button>
      </div>

      {/* Dashboard preview image goes here later */}
      <div className="mt-14 h-72 rounded-2xl bg-periwinkle/50" />
    </section>
  );
}
