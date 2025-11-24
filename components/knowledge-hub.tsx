"use client";

import { useMemo, useState } from "react";
import { boards as defaultBoards, type Resource } from "@/data/resources";
import { DashboardHeader } from "@/components/dashboard-header";
import { OrbitHero } from "@/components/orbit-hero";
import { PulseMetrics } from "@/components/pulse-metrics";
import { BoardSection } from "@/components/board-section";
import { AddResourceForm } from "@/components/add-resource-form";
import { ResourceCard } from "@/components/resource-card";

export function KnowledgeHub() {
  const [query, setQuery] = useState("");
  const [customResources, setCustomResources] = useState<Resource[]>([]);

  const filteredBoards = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return defaultBoards;

    return defaultBoards
      .map((board) => ({
        ...board,
        resources: board.resources.filter((resource) => {
          const haystack = [
            resource.title,
            resource.description,
            resource.platform,
            resource.tags.join(" ")
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        })
      }))
      .filter((board) => board.resources.length > 0);
  }, [query]);

  const filteredCustomResources = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return customResources;
    return customResources.filter((resource) => {
      const haystack = [
        resource.title,
        resource.description,
        resource.platform,
        resource.tags.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [customResources, query]);

  const handleNewResource = (resource: Resource) => {
    setCustomResources((prev) => [resource, ...prev]);
  };

  const hasResults = filteredBoards.length > 0 || filteredCustomResources.length > 0;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
      <DashboardHeader onSearch={setQuery} />
      <OrbitHero />
      <PulseMetrics />
      <AddResourceForm onCreate={handleNewResource} />

      {hasResults ? (
        <div className="space-y-16">
          {filteredBoards.map((board) => (
            <BoardSection key={board.id} board={board} />
          ))}
          {filteredCustomResources.length > 0 ? (
            <section className="space-y-6">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                    My Saved Drops
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Personal picks and new discoveries ready to share out.
                  </p>
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredCustomResources.map((resource, index) => (
                  <ResourceCard key={resource.id} resource={resource} index={index} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-white/70 p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900/40">
          <p className="text-lg font-medium text-slate-700 dark:text-slate-200">
            Nothing matched that vibe yet.
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Try a different keyword or drop a new resource into the hub.
          </p>
        </div>
      )}
    </div>
  );
}
