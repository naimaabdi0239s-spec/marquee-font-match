import kyoto from "@/assets/kyoto-network.png.asset.json";
import nasaru from "@/assets/nasaru-naturals.png.asset.json";
import victoryFarms from "@/assets/victory-farms-monochrome.svg";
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
    role: "Farm Owner · Shompole, Kenya",
    logo: nasaru.url,
  },
  {
    quote:
      "A special thanks to Acre Insights for their expertise and pioneering capability!",
    name: "Joseph Rehmann",
    role: "Founder & CEO · Victory Group",
    logo: victoryFarms,
  },
];

const loop = [...testimonials, ...testimonials];

export function TestimonialMarquee() {
  return (
    <section
      aria-label="Customer testimonials"
      className="marquee-font overflow-hidden bg-background py-14 text-foreground sm:py-16"
    >
      <div className="group flex">
        <div className="marquee-track flex w-max shrink-0 items-start group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              aria-hidden={i >= testimonials.length}
              className="flex w-[84vw] max-w-[440px] shrink-0 flex-col pr-9 sm:w-[440px] sm:pr-14 lg:w-[500px] lg:pr-16"
            >
              <blockquote className="text-[18px] font-normal leading-[1.55] tracking-[-0.025em] sm:text-[21px] sm:leading-[1.5]">
                “{t.quote.replace(/^“|”$/g, "")}”
              </blockquote>
              <figcaption className="mt-7 flex min-h-[76px] flex-col items-start">
                <div className="text-[14px] font-semibold leading-[1.35] tracking-[-0.01em] sm:text-[15px]">
                  {t.name}
                </div>
                <div className="mt-1 text-[12px] leading-[1.45] text-muted-foreground sm:text-[13px]">
                  {t.role}
                </div>
                <img
                  src={t.logo}
                  alt={`${t.role} logo`}
                  className="mt-4 h-7 max-w-[124px] object-contain object-left grayscale opacity-65 sm:h-8"
                />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
