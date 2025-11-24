"use client";

import { motion } from "framer-motion";
import { ResourceCard } from "@/components/resource-card";
import type { WorkspaceBoard } from "@/data/resources";

type BoardSectionProps = {
  board: WorkspaceBoard;
};

export function BoardSection({ board }: BoardSectionProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {board.title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {board.subtitle}
          </p>
        </div>
      </div>
      <motion.div
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        initial="initial"
        animate="animate"
      >
        {board.resources.map((resource, index) => (
          <ResourceCard key={resource.id} resource={resource} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
