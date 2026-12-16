"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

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

  useEffect(
    () => () => {
      if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    },
    [logoPreviewUrl],
  );

  const handleLogoChange = (file: File | null) => {
    setLogoPreviewUrl(file ? URL.createObjectURL(file) : null);
    onLogoChange(file);
  };

  return (
    <div className="space-y-5">

      {/* Business Logo */}
      <div>
        <label
          htmlFor="business_logo"
          className="mb-2 block text-[11px] font-semibold text-slate-800 dark:text-slate-200"
        >
          Business Logo <span className="text-red-500">*</span>
        </label>

        <div className="flex items-center gap-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/50">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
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
              <span className="text-2xl font-bold text-slate-300 dark:text-slate-600">
                B
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <input
              id="business_logo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(event) =>
                handleLogoChange(event.target.files?.[0] ?? null)
              }
              className="block w-full text-xs text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-[11px] file:font-semibold file:text-white hover:file:bg-blue-700 dark:text-slate-300"
            />
            <p className="mt-1.5 truncate text-[10px] text-slate-500 dark:text-slate-400">
              {data.business_logo?.name ?? "Choose a JPG, PNG, or WebP image (max 5 MB)."}
            </p>
          </div>
        </div>
      </div>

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