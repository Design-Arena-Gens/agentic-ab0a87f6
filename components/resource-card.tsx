"use client";

import { ExternalLink, PlayCircle, FileText, Hammer, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Resource } from "@/data/resources";
import { cn } from "@/lib/utils";

const iconMap = {
  video: PlayCircle,
  article: FileText,
  tool: Hammer,
  community: Users
} as const;

const colorMap: Record<Resource["type"], string> = {
  video: "from-sky-500/10 to-sky-500/0 border-sky-300/60 dark:border-slate-700",
  article:
    "from-emerald-500/10 to-emerald-500/0 border-emerald-300/60 dark:border-slate-700",
  tool: "from-amber-500/10 to-amber-500/0 border-amber-300/60 dark:border-slate-700",
  community:
    "from-violet-500/10 to-violet-500/0 border-violet-300/60 dark:border-slate-700"
};

type ResourceCardProps = {
  resource: Resource;
  index: number;
};

export function ResourceCard({ resource, index }: ResourceCardProps) {
  const Icon = iconMap[resource.type];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900/40 dark:ring-white/5",
        "bg-gradient-to-br",
        colorMap[resource.type]
      )}
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-inner dark:bg-slate-950">
          <Icon className="h-6 w-6 text-brand" />
        </span>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-slate-500">
            {resource.platform}
          </p>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {resource.title}
          </h3>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
        {resource.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition group-hover:bg-brand group-hover:text-white dark:bg-slate-800 dark:text-slate-300"
          >
            #{tag}
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          {resource.duration ? <span>{resource.duration}</span> : null}
          {resource.published ? <span>{resource.published}</span> : null}
        </div>
        <Link
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-sm font-semibold text-white transition hover:bg-brand/90"
        >
          Open <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
