"use client";

import Image from "next/image";
import { ImagePlus, UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type {
  BasicInformationField,
  ProjectDetailsFormData,
} from "./ProjectDetails.types";

interface Props {
  data: ProjectDetailsFormData;

  onChange: (
    field: BasicInformationField,
    value: string
  ) => void;
  onLogoChange: (file: File | null) => void;
}

const inputClass =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-blue-500/20";

export default function BasicInformationStep({
  data,
  onChange,
  onLogoChange,
}: Props) {
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [isDraggingLogo, setIsDraggingLogo] = useState(false);
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    },
    [logoPreviewUrl],
  );

  const handleLogoChange = (file: File | null) => {
    const supportedTypes = ["image/jpeg", "image/png", "image/webp"];
    setLogoPreviewUrl(
      file && supportedTypes.includes(file.type)
        ? URL.createObjectURL(file)
        : null,
    );
    onLogoChange(file);
  };

  const handleLogoDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDraggingLogo(false);
    handleLogoChange(event.dataTransfer.files[0] ?? null);
  };

  return (
    <div className="space-y-5">

      {/* Business Name */}
      <div>

        <label
          htmlFor="business_name"
          className="mb-2 block text-[11px] font-semibold text-slate-800 dark:text-slate-200"
        >
          Business Name <span className="text-red-500">*</span>
        </label>

        <input
          id="business_name"
          type="text"
          value={data.business_name}
          onChange={(e) =>
            onChange("business_name", e.target.value)
          }
          placeholder="Enter business name"
          maxLength={100}
          autoComplete="organization"
          className={inputClass}
        />

      </div>

      {/* Category */}
      <div>

        <label
          htmlFor="business_category"
          className="mb-2 block text-[11px] font-semibold text-slate-800 dark:text-slate-200"
        >
          Category <span className="text-red-500">*</span>
        </label>

        <input
          id="business_category"
          type="text"
          value={data.category}
          onChange={(e) =>
            onChange("category", e.target.value)
          }
          placeholder="Enter business category"
          maxLength={100}
          className={inputClass}
        />

      </div>

      {/* Business Logo */}
      <div>
        <p
          id="business_logo_label"
          className="mb-2 block text-[11px] font-semibold text-slate-800 dark:text-slate-200"
        >
          Business Logo <span className="text-red-500">*</span>
        </p>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setIsDraggingLogo(true);
          }}
          onDragLeave={(event) => {
            const nextTarget = event.relatedTarget;
            if (
              nextTarget instanceof Node &&
              event.currentTarget.contains(nextTarget)
            ) {
              return;
            }
            setIsDraggingLogo(false);
          }}
          onDrop={handleLogoDrop}
          className={`group relative flex min-h-28 items-center gap-4 rounded-2xl border border-dashed p-4 transition duration-200 ${
            isDraggingLogo
              ? "scale-[1.01] border-blue-500 bg-blue-50 shadow-md shadow-blue-500/10 dark:bg-blue-500/10"
              : "border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/70 dark:border-slate-700 dark:bg-slate-900/50 dark:hover:border-blue-500/60 dark:hover:bg-blue-500/5"
          }`}
        >
          <input
            ref={logoInputRef}
            id="business_logo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-labelledby="business_logo_label"
            aria-required="true"
            onChange={(event) => {
              handleLogoChange(event.target.files?.[0] ?? null);
              event.currentTarget.value = "";
            }}
            className="sr-only"
          />

          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
            {logoPreviewUrl ? (
              <Image
                src={logoPreviewUrl}
                alt="Business logo preview"
                width={64}
                height={64}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              <ImagePlus
                size={25}
                className="text-slate-400 transition-colors group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
              {data.business_logo?.name ?? "Drop your logo here"}
            </p>
            <p
              id="business_logo_help"
              aria-live="polite"
              className="mt-1 text-[10px] leading-4 text-slate-500 dark:text-slate-400"
            >
              JPG, PNG or WebP · Max 5 MB
            </p>
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              aria-describedby="business_logo_help"
              className="mt-2 inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-white px-2.5 text-[10px] font-semibold text-blue-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-blue-600 hover:text-white hover:ring-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-slate-800 dark:text-blue-300 dark:ring-slate-700 dark:hover:bg-blue-600 dark:hover:text-white"
            >
              <UploadCloud size={13} />
              {data.business_logo ? "Change logo" : "Browse files"}
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>

        <div className="mb-2 flex items-center justify-between">

          <label
            htmlFor="business_description"
            className="text-[11px] font-semibold text-slate-800 dark:text-slate-200"
          >
            Description <span className="font-normal text-slate-400">(Optional)</span>
          </label>

          <span className="text-[10px] text-slate-400">
            {data.description.length}/500
          </span>

        </div>

        <textarea
          id="business_description"
          value={data.description}
          onChange={(e) =>
            onChange("description", e.target.value)
          }
          placeholder="Tell us about your business"
          maxLength={500}
          rows={4}
          className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-xs leading-5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-blue-500/20"
        />

      </div>

    </div>
  );
}