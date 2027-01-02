import { StartLearningLink } from "@/components/site/StartLearningLink";
import { HeroCard } from "@/components/site/HeroCard";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="hero-act">
      <div className="hero-grid content-wrap">
        <div className="hero-copy">
          <h1 className="hero-title notebook-display">
            {hero.title.lead} <em>{hero.title.stress}</em>
            {hero.title.end}
          </h1>
          <p>{hero.body}</p>
          <div className="hero-actions">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <StartLearningLink />
              <a href={hero.secondary.href} className="hero-secondary">
                <span>{hero.secondary.label}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="hero-subline">{hero.subline}</p>
          </div>
        </div>
        <HeroCard />
      </div>
    </section>
  );
}
