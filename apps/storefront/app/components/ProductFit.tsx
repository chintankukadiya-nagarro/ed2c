import { useState } from "react";
import { Link } from "react-router";

import { computeFit, getFitSet, type FitResult } from "~/lib/product-fit";

export function ProductFit({
  title,
  handle,
  vendor,
}: {
  title: string;
  handle: string;
  vendor: string | null | undefined;
}) {
  const { questions } = getFitSet(vendor);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<FitResult | null>(null);

  const complete = questions.every((q) => answers[q.id]);

  return (
    <section id="product-fit" aria-labelledby="fit-heading" className="border-border scroll-mt-24 border-t py-12">
      <h2 id="fit-heading" className="type-heading-xl mb-2">Is this right for you?</h2>
      <p className="text-on-surface-secondary mb-8 max-w-xl text-sm">
        Answer four quick questions to see how well {title} fits you.
      </p>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <form
          className="grid content-start gap-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (complete) setResult(computeFit(title, handle, vendor, answers));
          }}
        >
          {questions.map((q, index) => (
            <fieldset key={q.id}>
              <legend className="mb-2 text-sm font-medium">
                {index + 1}. {q.title}
              </legend>
              <div className="flex flex-wrap gap-2">
                {q.options.map((option) => {
                  const selected = answers[q.id] === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: option.value }));
                        setResult(null);
                      }}
                      className={`rounded-button h-11 border px-4 text-sm ${selected ? "button-primary" : "border-border"}`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={!complete}
              className="rounded-button button-primary h-11 px-5 text-sm disabled:opacity-50"
            >
              {complete ? "See my fit score" : "Answer all questions"}
            </button>
            {Object.keys(answers).length > 0 ? (
              <button
                type="button"
                className="rounded-button border-border h-11 border px-5 text-sm"
                onClick={() => {
                  setAnswers({});
                  setResult(null);
                }}
              >
                Retake
              </button>
            ) : null}
          </div>
        </form>

        <aside aria-label="Your fit score" aria-live="polite" className="border-border h-fit border p-6 lg:sticky lg:top-24">
          {result ? (
            <>
              <p className="text-on-surface-secondary text-xs">Your fit score</p>
              <p className="mt-1 text-5xl font-medium">{result.score}%</p>
              <p className="mt-1 text-sm font-semibold">{result.label}</p>
              <div
                className="bg-surface-secondary mt-4 h-2 w-full overflow-hidden rounded-full"
                role="progressbar"
                aria-valuenow={result.score}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Fit score"
              >
                <div className="bg-on-surface h-full" style={{ width: `${result.score}%` }} />
              </div>
              <p className="text-on-surface-secondary mt-4 text-sm">{result.summary}</p>
              <ul role="list" className="mt-4 grid gap-2 text-sm">
                {result.reasons.map((reason) => (
                  <li key={reason.question} className="flex gap-2">
                    <span aria-hidden="true">{reason.ok ? "✓" : "–"}</span>
                    <span>
                      <span className="sr-only">{reason.ok ? "Matches: " : "Does not match: "}</span>
                      {reason.question} <span className="text-on-surface-secondary">{reason.answer}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {result.score < 80 ? (
                <p className="mt-4 text-sm">
                  Want a closer match?{" "}
                  <Link to="/consultation" className="underline">Talk to an expert</Link>.
                </p>
              ) : null}
            </>
          ) : (
            <>
              <p className="text-on-surface-secondary text-xs">Your fit score</p>
              <p className="mt-1 text-5xl font-medium">--</p>
              <p className="text-on-surface-secondary mt-4 text-sm">Answer the questions to see your score.</p>
            </>
          )}
          <p className="text-on-surface-secondary mt-4 text-xs">
            Sample scoring for the demo. Not a diagnosis or medical advice.
          </p>
        </aside>
      </div>
    </section>
  );
}