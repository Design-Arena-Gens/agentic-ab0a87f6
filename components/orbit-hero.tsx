"use client";

import { motion } from "framer-motion";

const highlights = [
  "Mission Control Overview",
  "Publishing Orbit Planner",
  "Ops Escalation Runbook"
];

export function OrbitHero() {
  return (
    <motion.section
      className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-200 p-10 text-slate-900 shadow-lg dark:border-slate-800 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-50"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.1),_transparent_50%)] dark:bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2),_transparent_55%)]" />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            Workflow Radar
          </div>
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
            Plug into a single source for creative ops, production rituals, and
            high-signal knowledge drops.
          </h2>
          <p className="max-w-xl text-base text-slate-600 dark:text-slate-300">
            This dashboard keeps your team synced on what to watch, learn, and deploy.
            Streamlined for sendability—drop it in Slack, Notion, or email and the hub
            stays perfectly formatted.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-medium">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full bg-brand/10 px-4 py-2 text-brand shadow-inner dark:bg-brand/20 dark:text-brand-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <motion.div
          className="relative rounded-3xl border border-slate-200/80 bg-white/70 p-6 shadow-lg backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/70"
          whileHover={{ rotate: -1.5 }}
        >
          <div className="absolute inset-0 -z-10 bg-[conic-gradient(from_120deg,_rgba(37,99,235,0.15),_transparent_60%)] blur-2xl" />
          <div className="space-y-4">
            <header className="flex items-center justify-between">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                Live Session
              </span>
              <span className="text-xs text-slate-400">Updated 12m ago</span>
            </header>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <p>
                ↗ Revisit the{" "}
                <span className="font-semibold text-brand">Launch Debrief Reels</span>{" "}
                for story arc inspiration.
              </p>
              <p>
                ⚙️ Sync automations with <span className="font-semibold">Zapier</span>{" "}
                to push wins into the #ops channel.
              </p>
              <p>
                🎯 Align on this week’s focus:{" "}
                <span className="font-semibold">
                  Audience Warm-up {" > "} Conversion
                </span>
              </p>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-slate-100 px-4 py-3 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
              <span>Share-ready link</span>
              <span>agentic-hub.io/workflow</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
