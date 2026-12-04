import { landing } from "../../data/landing-content";

export default function Features() {
  const { title, subtitle, quote, items } = landing.offer;

  return (
    <section className="bg-navy py-16 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-semibold tracking-tighter">{title}</h2>
        <p className="mt-2 text-center text-white/70 font-normal text-lg">{subtitle}</p>

        <div className="my-24 grid items-center gap-8 md:grid-cols-2">
          {/* Folder illustration goes here later */}
          <div className="h-64 rounded-xl bg-periwinkle/60" />

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.no}
                className="flex items-center gap-4 rounded-xl bg-white/10 p-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white font-bold text-navy">
                  {item.no}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-sm text-white/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-12 w-fit rounded bg-white/10 px-3 py-1 text-center font-medium">
          “{quote}”
        </p>
      </div>
    </section>
  );
}
