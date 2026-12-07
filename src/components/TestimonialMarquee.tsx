import kyoto from "@/assets/kyoto-network.png.asset.json";
import nasaru from "@/assets/nasaru-naturals.png.asset.json";
import woodgrow from "@/assets/africa-woodgrow.png.asset.json";

const testimonials = [
  {
    quote:
      "We have spoken to so many different companies, and all of them are probably much larger than Acre Insights. However, what we found in Acre Insights, we haven’t found anywhere else: the knowledge, the team, the commitment to our projects. That has led us to make an internal decision to have them as our primary dMRV partner for all of our agroforestry projects in Africa, as well as outside of Africa.",
    name: "Amro Zakaria",
    role: "Kyoto Network",
    logo: kyoto.url,
  },
  {
    quote:
      "The maps were excellent. But the bigger payoff came from something we hadn't planned.",
    name: "Janno van der Laan",
    role: "Farm Owner, Shompole, Kenya",
    logo: nasaru.url,
  },
  {
    quote: "A special thanks to Acre Insights for their expertise and pioneering capability!",
    name: "Joseph Rehmann",
    role: "Founder & CEO, Victory Group",
    logo: woodgrow.url,
  },
];

const loop = [...testimonials, ...testimonials];

export function TestimonialMarquee() {
  return (
    <section className="marquee-font overflow-hidden bg-background py-16 text-foreground">
      <div className="group flex">
        <div className="marquee-track flex w-max shrink-0 items-start group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              aria-hidden={i >= testimonials.length}
              className="w-[80vw] shrink-0 pr-12 sm:w-[520px] sm:pr-20 lg:w-[640px]"
            >
              <blockquote className="text-xl font-medium leading-snug tracking-tight sm:text-3xl">
                “{t.quote.replace(/^“|”$/g, "")}”
              </blockquote>
              <figcaption className="mt-6">
                <div className="text-base font-semibold">{t.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">{t.role}</div>
                <img src={t.logo} alt={`${t.role} logo`} className="mt-4 h-10 w-auto object-contain grayscale" />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
