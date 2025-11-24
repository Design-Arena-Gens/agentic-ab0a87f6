"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus } from "lucide-react";

import type { Resource } from "@/data/resources";

const formSchema = z.object({
  title: z.string().min(3, "Add at least 3 characters."),
  description: z.string().min(10, "Share a quick blurb or takeaway."),
  url: z
    .string()
    .url("Drop a valid URL so you can jump back to it.")
    .max(300),
  platform: z.string().min(2, "Where does this live?"),
  type: z.enum(["video", "article", "tool", "community"]),
  tags: z.string().optional()
});

type FormValues = z.infer<typeof formSchema>;

type AddResourceFormProps = {
  onCreate: (resource: Resource) => void;
};

export function AddResourceForm({ onCreate }: AddResourceFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: "video"
    }
  });

  const onSubmit = async (values: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const newResource: Resource = {
      id: `custom-${Date.now()}`,
      title: values.title,
      description: values.description,
      url: values.url,
      platform: values.platform,
      type: values.type,
      tags: values.tags
        ?.split(",")
        .map((tag) => tag.trim())
        .filter(Boolean) ?? []
    };

    onCreate(newResource);
    reset();
    setIsOpen(false);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/40">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Capture Knowledge
          </p>
          <h3 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
            Plug in your own drops
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Save standout resources, reels, or docs so your crew can grab them in one
            move.
          </p>
        </div>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:bg-brand/90"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="resource-form"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div
        id="resource-form"
        className={`grid overflow-hidden transition-all duration-300 ${
          isOpen ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 overflow-hidden"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Title"
              error={errors.title?.message}
              input={
                <input
                  {...register("title")}
                  className="input"
                  placeholder="What should the team call this?"
                />
              }
            />
            <Field
              label="Platform"
              error={errors.platform?.message}
              input={
                <input
                  {...register("platform")}
                  className="input"
                  placeholder="YouTube, Notion, Airtable..."
                />
              }
            />
          </div>
          <Field
            label="Description"
            error={errors.description?.message}
            input={
              <textarea
                {...register("description")}
                className="input min-h-[120px]"
                placeholder="What makes this gold? Key insight, outcome, or framework."
              />
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="URL"
              error={errors.url?.message}
              input={
                <input
                  {...register("url")}
                  className="input"
                  placeholder="https://"
                />
              }
            />
            <Field
              label="Format"
              error={errors.type?.message}
              input={
                <select {...register("type")} className="input">
                  <option value="video">Video</option>
                  <option value="article">Article / Playbook</option>
                  <option value="tool">Tool / App</option>
                  <option value="community">Community / Group</option>
                </select>
              }
            />
          </div>
          <Field
            label="Tags"
            hint="Comma separated. e.g. systems, onboarding, reels"
            error={errors.tags?.message}
            input={<input {...register("tags")} className="input" placeholder="tags" />}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving
              </>
            ) : (
              "Save to Hub"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  input: React.ReactNode;
};

function Field({ label, hint, error, input }: FieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-200">
      <span>{label}</span>
      {input}
      {hint ? <span className="text-xs font-normal text-slate-400">{hint}</span> : null}
      {error ? <span className="text-xs font-normal text-rose-500">{error}</span> : null}
    </label>
  );
}
