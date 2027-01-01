import { heroCard } from "@/lib/content";

/* A learner's card as the app draws it (socratink src/ui/tokens.css): ivory paper, a serif question,
 * the learner's words on a ruled line with the tutor's pencil mark, and the tutor's next question beside them. */
export function HeroCard() {
  const { answer } = heroCard;
  return (
    <figure className="hero-card-scene">
      <div className="hero-card-under" aria-hidden="true" />
      <p className="hero-card-tab">
        <span className="hero-card-dot" aria-hidden="true" />
        {heroCard.project}
      </p>
      <div className="hero-card">
        <p className="hero-card-meta">
          <span>
            {heroCard.number}
            <span className="hero-card-slash" aria-hidden="true">/</span>
            {heroCard.topic}
          </span>
          <span className="hero-card-state">{heroCard.state}</span>
        </p>
        <p className="hero-card-question">{heroCard.question}</p>
        <div className="hero-card-answer">
          <p className="hero-card-label">{heroCard.answerLabel}</p>
          <p className="hero-card-words">
            {answer.before}
            <span className="hero-card-pencil">{answer.noticed}</span>
            {answer.after}
          </p>
        </div>
        <div className="hero-card-note">
          <p className="hero-card-label hero-card-label-note">{heroCard.noteLabel}</p>
          <p className="hero-card-prompt">{heroCard.note}</p>
        </div>
      </div>
      <figcaption className="sr-only">{heroCard.caption}</figcaption>
    </figure>
  );
}
