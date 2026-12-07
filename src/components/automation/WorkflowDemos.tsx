"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Check } from "lucide-react";

/**
 * Lightweight, illustrative workflow demos. They show how a flow works step by step.
 * Nothing here is live data or a client result, and the page says so.
 */
const DEMOS = [
  {
    id: "whatsapp",
    tab: "WhatsApp lead automation",
    steps: [
      { title: "Lead arrives", text: "A visitor submits a form or messages on WhatsApp." },
      { title: "AI qualifies", text: "The system asks about need, budget and timeline, and scores the lead." },
      { title: "CRM updated", text: "The lead, answers and score are saved with the source and campaign." },
      { title: "Team notified", text: "Sales gets an alert with a summary and a one-tap reply link." },
    ],
  },
  {
    id: "support",
    tab: "Customer support agent",
    steps: [
      { title: "Question asked", text: "A customer asks about pricing, timing or an order." },
      { title: "Answer retrieved", text: "The agent looks up your approved documents and policies." },
      { title: "Reply sent", text: "It replies in the customer's language within your guardrails." },
      { title: "Escalated if needed", text: "Complex or sensitive questions go to a person with the conversation summary." },
    ],
  },
  {
    id: "routing",
    tab: "Lead routing",
    steps: [
      { title: "Lead captured", text: "A new enquiry comes in from any channel." },
      { title: "Qualified", text: "Budget, urgency and fit are checked against your rules." },
      { title: "Scored", text: "The lead is marked hot, warm or cold." },
      { title: "Routed", text: "Hot leads go to a salesperson now. Others get follow-up sequences." },
    ],
  },
];

export default function WorkflowDemos() {
  const [active, setActive] = useState(0);
  const [step, setStep] = useState(-1); // -1 = not started
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const demo = DEMOS[active];

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
  };

  useEffect(() => stop, []);

  const play = () => {
    stop();
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(demo.steps.length - 1);
      return;
    }
    setStep(0);
    setRunning(true);
    let i = 0;
    timer.current = setInterval(() => {
      i += 1;
      if (i >= demo.steps.length) {
        stop();
        return;
      }
      setStep(i);
    }, 1100);
  };

  const choose = (i: number) => {
    stop();
    setActive(i);
    setStep(-1);
  };

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-20 bg-neutral-50 border-y border-neutral-200/80" aria-labelledby="demo-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 id="demo-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            See how a workflow runs
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600">
            Pick a workflow and press play. These are illustrations of how the flows work, not live data or client results.
          </p>
        </div>

        <div role="tablist" aria-label="Workflow examples" className="flex flex-wrap justify-center gap-2 mb-6">
          {DEMOS.map((d, i) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={active === i}
              onClick={() => choose(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                active === i ? "bg-neutral-900 text-white border-neutral-900" : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400"
              }`}
            >
              {d.tab}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-neutral-200 p-5 sm:p-8">
          <ol className="grid md:grid-cols-4 gap-4">
            {demo.steps.map((s, i) => {
              const done = step >= i;
              return (
                <li
                  key={s.title}
                  aria-current={step === i ? "step" : undefined}
                  className={`rounded-2xl border p-4 transition-colors ${done ? "border-neutral-900 bg-neutral-50" : "border-neutral-200"}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center ${
                        done ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : i + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-neutral-900">{s.title}</h3>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">{s.text}</p>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex justify-center">
            <button
              onClick={play}
              disabled={running}
              className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 text-white rounded-full text-sm font-medium hover:bg-neutral-800 disabled:opacity-60 transition-colors"
            >
              {step >= demo.steps.length - 1 && !running ? <RotateCcw className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
              {step >= demo.steps.length - 1 && !running ? "Replay" : running ? "Running..." : "Play workflow"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
