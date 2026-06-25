import {
  Croissant,
  Gem,
  Package,
  Heart,
  Sunrise,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Scallop } from "@/components/site/Decorations";

type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const features: Feature[] = [
  {
    icon: Croissant,
    title: "Freshly Homemade",
    body: "Baked by hand and packed fresh — never mass-produced, never sitting on a shelf.",
  },
  {
    icon: Gem,
    title: "Premium Ingredients",
    body: "Only carefully selected oats, nuts, and natural sweetness make it into the bowl.",
  },
  {
    icon: Package,
    title: "Small Batch Quality",
    body: "Tiny batches mean every jar gets real attention, from the first oat to the last.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    body: "A homemade recipe perfected over time and prepared with genuine care.",
  },
  {
    icon: Sunrise,
    title: "Perfect for Breakfast",
    body: "Golden, crunchy clusters that turn yoghurt, milk, or fruit into a treat.",
  },
  {
    icon: Leaf,
    title: "Healthy Snack",
    body: "Wholesome and satisfying — the feel-good crunch you can reach for any time.",
  },
];

export function WhyMimi() {
  return (
    <section id="why" className="relative bg-cream px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.32em] text-toast">
              Why Mimi Crunch
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-4 text-3xl text-cocoa sm:text-4xl md:text-5xl">
              Little reasons to love every jar
            </h2>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal as="li" key={feature.title} delay={i * 80}>
                <article className="group h-full rounded-card border border-rose/30 bg-white p-7 shadow-[0_18px_44px_-30px_rgba(90,62,54,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-rose/60 hover:shadow-[0_28px_56px_-26px_rgba(210,114,127,0.45)]">
                  <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-blush text-berry transition-all duration-300 group-hover:scale-105 group-hover:bg-rose group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-xl text-cocoa">{feature.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-cocoa-soft">{feature.body}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>

      {/* scallop into the order (berry) section */}
      <Scallop fill="text-berry" className="absolute inset-x-0 bottom-0" />
    </section>
  );
}
