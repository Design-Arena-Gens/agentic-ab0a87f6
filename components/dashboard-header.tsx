"use client";

import { Search, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

type DashboardHeaderProps = {
  onSearch: (value: string) => void;
};

export function DashboardHeader({ onSearch }: DashboardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/50 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-4">
        <div className="rounded-2xl bg-brand/10 p-3 text-brand shadow-inner dark:bg-brand/20">
          <Sparkles className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Workflow Command Center
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Curated drops, playbooks, and quick hits to keep production sharp.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex h-12 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm shadow-inner transition focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/20 dark:border-slate-800 dark:bg-slate-950">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search by tag, platform, or title..."
            className="w-48 bg-transparent text-sm text-slate-700 focus:outline-none dark:text-slate-200"
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>
        <ThemeToggle />
      </div>
    </header>
  );
}
