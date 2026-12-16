type QA = { question: string; answer: string };

type HomeFindingQuestionsProps = {
  heading?: string;
  intro?: string;
  items: QA[];
};

/**
 * AEO-oriented Q&A block: direct extractable answers under H2/H3.
 */
export default function HomeFindingQuestions({
  heading = "Questions buyers ask before hiring a Berkshire Hathaway HomeServices agent",
  intro = "Straight answers for people searching for a home in Las Vegas, Nevada, California, or Arizona — and deciding whether Dr. Jan Duffy is the right guide.",
  items,
}: HomeFindingQuestionsProps) {
  return (
    <section
      className="py-16 md:py-20 bg-white"
      aria-labelledby="home-finding-q-heading"
    >
      <div className="container mx-auto max-w-4xl px-4">
        <h2
          id="home-finding-q-heading"
          className="font-display text-3xl md:text-4xl text-slate-900 mb-3"
        >
          {heading}
        </h2>
        <p className="text-slate-600 mb-10 leading-relaxed">{intro}</p>
        <div className="space-y-8">
          {items.map((item) => (
            <article
              key={item.question}
              className="border-t border-stone-200 pt-8"
            >
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {item.question}
              </h3>
              <p className="text-slate-700 leading-relaxed" data-aeo-answer>
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
