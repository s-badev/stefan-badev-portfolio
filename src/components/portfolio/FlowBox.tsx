import { useEffect, useRef, useState } from "react";
import { flows, type FlowId } from "@/data/content";
import { useLang } from "./lang";

type Entry = { who: string; text: string };

/** Simulated walkthrough of a workflow with sample data. It makes no network calls. */
export function FlowBox({ id }: { id: FlowId }) {
  const { lang, tr } = useLang();
  const flow = flows[id];
  const [question, setQuestion] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "finished">("idle");
  const [current, setCurrent] = useState(-1);
  const [completed, setCompleted] = useState(0);
  const [log, setLog] = useState<Entry[]>([]);
  const [gate, setGate] = useState<number | null>(null);
  const run = useRef(0);
  const resolveGate = useRef<((choice: number) => void) | null>(null);
  const gateRef = useRef<HTMLDivElement>(null);

  // Cancels a run in progress when the component goes away.
  useEffect(
    () => () => {
      run.current++;
    },
    [],
  );

  useEffect(() => {
    if (gate !== null) gateRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [gate]);

  const reset = () => {
    run.current++;
    setStatus("idle");
    setCurrent(-1);
    setCompleted(0);
    setLog([]);
    setGate(null);
  };

  const fill = (text: string) => {
    const sample = flow.questions?.[question];
    if (!sample) return text;
    return text
      .replace("{q}", sample.q[lang])
      .replace("{c}", sample.passage[lang])
      .replace("{a}", sample.answer[lang]);
  };

  const start = async () => {
    reset();
    const mine = run.current;
    const pause = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 250 : 800;
    setStatus("running");
    for (const [i, step] of flow.steps.entries()) {
      setCurrent(i);
      setLog((l) => [...l, { who: step.name[lang], text: fill(step.text[lang]) }]);
      if (step.choices) {
        const picked = await new Promise<number>((resolve) => {
          resolveGate.current = resolve;
          setGate(i);
        });
        if (mine !== run.current) return;
        setGate(null);
        const result = step.choices[picked]!.result[lang];
        setLog((l) => [...l, { who: tr.flow.you, text: result }]);
      } else {
        await new Promise((resolve) => setTimeout(resolve, pause));
      }
      if (mine !== run.current) return;
      setCurrent(-1);
      setCompleted(i + 1);
    }
    setStatus("finished");
  };

  return (
    <div className="flowbox" data-flow={id}>
      <ol className="nodes" aria-label={tr.flow.stepsLabel}>
        {flow.steps.map((step, i) => (
          <li
            key={step.name.en}
            className={[step.choices && "human", i === current && "on", i < completed && "done"]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="node">{step.name[lang]}</span>
          </li>
        ))}
      </ol>
      {flow.questions && (
        <div className="ask" role="group" aria-label={tr.flow.questionLabel}>
          {flow.questions.map((sample, i) => (
            <button
              key={sample.q.en}
              type="button"
              aria-pressed={i === question}
              onClick={() => {
                reset();
                setQuestion(i);
              }}
            >
              {sample.q[lang]}
            </button>
          ))}
        </div>
      )}
      <div className="ctrl">
        <button className="btn solid" type="button" onClick={start} disabled={status === "running"}>
          {status === "running"
            ? tr.flow.running
            : status === "finished"
              ? `↻ ${tr.flow.again}`
              : `▶ ${tr.flow.run}`}
        </button>
        <small>{tr.flow.note}</small>
      </div>
      <div className={gate === null ? undefined : "gate"} ref={gateRef}>
        {gate !== null && (
          <>
            <p>{tr.flow.yourTurn}</p>
            {flow.steps[gate]?.choices?.map((choice, i) => (
              <button
                key={choice.label.en}
                type="button"
                className={i ? "btn" : "btn solid"}
                onClick={() => resolveGate.current?.(i)}
              >
                {choice.label[lang]}
              </button>
            ))}
          </>
        )}
      </div>
      <ul className="log" aria-live="polite">
        {log.map((entry, i) => (
          <li key={i}>
            <b>{entry.who}</b>
            <span>{entry.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
