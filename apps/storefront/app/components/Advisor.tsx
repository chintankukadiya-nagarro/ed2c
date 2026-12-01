import { createContext, useContext, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

import { advisorChips, advisorGreeting, advisorReply, advisorTitle, type AdvisorLink } from "~/lib/advisor";
import { useBrand } from "~/lib/brand";

type ChatLine = { role: "user" | "advisor"; text: string; links?: AdvisorLink[] };

type AdvisorApi = {
  openAdvisor: (question?: string) => void;
};

const AdvisorContext = createContext<AdvisorApi | null>(null);

export function useAdvisor(): AdvisorApi {
  const api = useContext(AdvisorContext);
  if (!api) throw new Error("useAdvisor() needs AdvisorProvider.");
  return api;
}

export function AdvisorProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState<{ id: number; question?: string } | null>(null);
  const nextId = useRef(0);

  const api: AdvisorApi = {
    openAdvisor(question) {
      nextId.current += 1;
      setRequest({ id: nextId.current, question });
      setOpen(true);
    },
  };

  return (
    <AdvisorContext.Provider value={api}>
      {children}
      <AdvisorDock open={open} request={request} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} />
    </AdvisorContext.Provider>
  );
}

function AdvisorDock({
  open,
  request,
  onOpen,
  onClose,
}: {
  open: boolean;
  request: { id: number; question?: string } | null;
  onOpen: () => void;
  onClose: () => void;
}) {
  const brand = useBrand();
  const titleId = useId();
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const seen = useRef(0);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [lines, setLines] = useState<ChatLine[]>([]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [lines, pending, open]);

  useEffect(() => {
    if (!open || !request || request.id === seen.current) return;
    seen.current = request.id;
    if (request.question) send(request.question);
    else inputRef.current?.focus();
    // send is stable for a given brand; the request id is the trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, request]);

  function send(question: string) {
    const text = question.trim();
    if (!text || pending) return;
    setLines((current) => [...current, { role: "user", text }]);
    setDraft("");
    setPending(true);
    window.setTimeout(() => {
      const reply = advisorReply(brand.key, text);
      setLines((current) => [...current, { role: "advisor", text: reply.text, links: reply.links }]);
      setPending(false);
    }, 650);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    send(draft);
  }

  return (
    <>
      {open ? (
        <section
          className="border-border bg-surface fixed end-3 bottom-36 z-40 flex h-[min(36rem,calc(100svh-11rem))] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[var(--radius-card)] border shadow-[0_18px_50px_rgba(0,0,0,0.25)] md:bottom-24"
          aria-labelledby={titleId}
        >
          <header className="bg-on-surface text-surface flex items-start gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <strong id={titleId} className="block text-sm">
                {advisorTitle(brand.key)}
              </strong>
              <span className="block text-xs opacity-80">Demo. Scripted answers. Not medical advice.</span>
            </div>
            <button type="button" className="text-sm" onClick={onClose} aria-label="Close advisor">
              Close
            </button>
          </header>
          <div ref={logRef} className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <p className="bg-surface-secondary max-w-[85%] rounded-[var(--radius)] px-3 py-2 text-sm">{advisorGreeting(brand.key)}</p>
            {lines.map((line, index) => (
              <div key={`${line.role}-${index}`} className={line.role === "user" ? "self-end" : "self-start"}>
                <p
                  className={`max-w-[18rem] rounded-[var(--radius)] px-3 py-2 text-sm ${line.role === "user" ? "bg-primary text-white" : "bg-surface-secondary"}`}
                >
                  {line.text}
                </p>
                {line.links?.length ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {line.links.map((link) => (
                      <a key={link.href} href={link.href} className="text-primary text-sm underline underline-offset-4">
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {pending ? <p className="text-on-surface-secondary text-sm">Thinking…</p> : null}
          </div>
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {advisorChips(brand.key).map((chip) => (
              <button
                key={chip}
                type="button"
                className="border-border rounded-full border px-3 py-1 text-xs"
                onClick={() => send(chip)}
                disabled={pending}
              >
                {chip}
              </button>
            ))}
          </div>
          <form className="border-border flex gap-2 border-t p-3" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="advisor-question">
              Message
            </label>
            <input
              ref={inputRef}
              id="advisor-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about hair, skin, or a product"
              className="min-h-11 min-w-0 flex-1"
              autoComplete="off"
            />
            <button type="submit" className="rounded-button button-primary h-11 px-4 text-sm" disabled={pending || !draft.trim()}>
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        className="bg-primary text-white fixed end-3 bottom-20 z-40 inline-flex size-14 items-center justify-center rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.25)] md:bottom-6"
        aria-label={open ? "Close advisor" : "Ask the advisor"}
        aria-expanded={open}
        onClick={() => (open ? onClose() : onOpen())}
      >
        <ChatIcon />
      </button>
    </>
  );
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 5h16v11H9l-5 4z" />
    </svg>
  );
}
