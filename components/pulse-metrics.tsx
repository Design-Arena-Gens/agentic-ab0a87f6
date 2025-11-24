"use client";

import { motion } from "framer-motion";
import { BarChart3, Clock, GraduationCap } from "lucide-react";

const metricBlocks = [
  {
    icon: GraduationCap,
    label: "Playbooks Locked",
    value: "18",
    delta: "+4 this month",
    glow: "from-sky-500/20 to-sky-500/0"
  },
  {
    icon: Clock,
    label: "Hours Saved",
    value: "42h",
    delta: "Automations on",
    glow: "from-emerald-500/20 to-emerald-500/0"
  },
  {
    icon: BarChart3,
    label: "Campaign Win Rate",
    value: "68%",
    delta: "+12% vs last sprint",
    glow: "from-violet-500/20 to-violet-500/0"
  }
];

export function PulseMetrics() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {metricBlocks.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${metric.glow}`}
            />
            <div className="relative flex items-center gap-4">
              <span className="rounded-2xl bg-white/70 p-3 text-brand shadow-inner dark:bg-slate-950/70">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {metric.label}
                </p>
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{metric.delta}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
