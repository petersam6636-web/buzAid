"use client";

import type {
  BasicInformationField,
  ProjectDetailsFormData,
} from "./projectDetails.types";

interface Props {
  data: ProjectDetailsFormData;

  onChange: (
    field: BasicInformationField,
    value: string
  ) => void;
}

const inputClass =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-blue-500/20";

export default function BasicInformationStep({
  data,
  onChange,
}: Props) {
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