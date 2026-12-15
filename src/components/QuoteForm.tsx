import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export interface FormFieldDef {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  type?: 'text' | 'email' | 'tel' | 'date';
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  multiline?: boolean;
  full?: boolean;
  sectionTitle?: string;
  sectionSubtitle?: string;
  sectionDescription?: string;
  showWhen?: {
  field: string;
  value: string;
};

  options?: {
    label: string;
    value: string;
    description?: string;
  }[];

  fieldType?: 'text' | 'email' | 'tel' | 'textarea' | 'radio' | 'select';
}

interface QuoteFormProps {
  fields: FormFieldDef[];
  submitLabel: string;
  layout?: 'row' | 'stack';
  confirmationMessage?: string;
}

export function QuoteForm({
  fields,
  submitLabel,
  layout = 'row',
  confirmationMessage = 'Thank you! Our shipping team will reach out shortly with your custom quote.',
}: QuoteFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [selectedValues, setSelectedValues] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    fields.forEach((f) => {
  if (
    f.showWhen &&
    selectedValues[f.showWhen.field] !== f.showWhen.value
  ) {
    return;
  }

  const value = (formData.get(f.name) || '').toString().trim();
      if (f.required && !value) {
  nextErrors[f.name] = `Please select ${f.label.toLowerCase()}.`;
} else if (value && f.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) {
        nextErrors[f.name] = 'Enter a valid email address.';
      } else if (
        value &&
        f.name === 'phone' &&
        !/^[0-9+\s-]{7,15}$/.test(value)
      ) {
        nextErrors[f.name] = 'Enter a valid phone number.';
      } else if (
  value &&
  f.name === 'pickupPincode' &&
  !/^[0-9]{6}$/.test(value)
) {
  nextErrors[f.name] = 'Enter a valid 6-digit pickup pincode.';
}
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setSelectedValues({});
      e.currentTarget.reset();
    } else {
      setSubmitted(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div
        className={
          layout === 'row'
            ? 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 items-end'
            : 'grid grid-cols-1 gap-5 sm:grid-cols-2'
        }
      >
        {fields.map((field) => {
  if (
    field.showWhen &&
    selectedValues[field.showWhen.field] !== field.showWhen.value
  ) {
    return null;
  }

  const hasError = Boolean(errors[field.name]);

  return (
            <div 
              key={field.name}
              className={
                field.full && layout === 'stack' ? 'sm:col-span-2' : ''
              }
            >
              {field.sectionTitle && (
                <h3 className="col-span-full text-base font-bold text-[#1E0B3B] pt-4">
                  {field.sectionTitle}
                  </h3>
                )}
              {field.sectionSubtitle && (
                <h4 className="text-sm font-bold text-violet-700">
                  {field.sectionSubtitle}
                </h4>
              )}
              {field.sectionDescription && (
                <p className="text-sm text-slate-500 -mt-1 mb-2">
                  {field.sectionDescription}
                  </p>
                )}
              <label
                htmlFor={`qs-${field.name}`}
                className="block text-sm font-semibold text-slate-700 mb-2"
              >
                {field.label}
                {field.required && <span className="text-violet-600 ml-0.5">*</span>}
              </label>
              {field.fieldType === 'radio' ? (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {field.options?.map((option) => (
      <label
        key={option.value}
        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 cursor-pointer hover:border-violet-400 transition-colors"
      >
        <input
  type="radio"
  name={field.name}
  value={option.value}
  checked={selectedValues[field.name] === option.value}
  onChange={() =>
    setSelectedValues((prev) => ({
      ...prev,
      [field.name]: option.value,
    }))
  }
  className="mt-1 accent-violet-700"
  required={field.required}
/>
        <span>
          <span className="block text-sm font-semibold text-[#1E0B3B]">
            {option.label}
          </span>
          {option.description && (
            <span className="block text-xs text-slate-500 mt-1">
              {option.description}
            </span>
          )}
        </span>
      </label>
    ))}
  </div>
                ) : field.fieldType === 'select' ? (
                <select
                id={`qs-${field.name}`}
                name={field.name}
                defaultValue=""
                required={field.required}
                aria-invalid={hasError}
                className={`w-full rounded-xl border px-4 py-3 text-sm text-[#1E0B3B] shadow-sm transition-all duration-200 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-600/15 ${
                  hasError
                  ? 'border-red-500 bg-red-50/40'
                  : 'border-violet-200 bg-violet-50/30 focus:bg-white'
                }`}
                >
                  <option value="" disabled>
                    {field.placeholder || 'Select an option'}
                    </option>
                    {field.options?.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
) : field.multiline ? (
                <textarea
                  id={`qs-${field.name}`}
                  name={field.name}
                  rows={5}
            
                  placeholder={field.placeholder}
                  aria-invalid={hasError}
                  className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E0B3B] placeholder:text-slate-400 shadow-sm transition-all duration-200 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-600/15 ${
                    hasError
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-violet-200 bg-violet-50/30 focus:border-violet-600 focus:bg-white'
                  }`}
                />
              ) : (
                <input
                  id={`qs-${field.name}`}
                  name={field.name}
                  type={field.type || 'text'}
                  inputMode={field.inputMode}
                  placeholder={field.placeholder}
                  aria-invalid={hasError}
                  className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E0B3B] placeholder:text-slate-400 shadow-sm transition-all duration-200 focus:outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-600/15 ${
                    hasError
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-violet-200 bg-violet-50/30 focus:border-violet-600 focus:bg-white'
                  }`}
                />
              )}
              {hasError && (
                <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                  {errors[field.name]}
                </p>
              )}
            </div>
          );
        })}

        <div className={layout === 'stack' ? 'sm:col-span-2 pt-1' : ''}>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-violet-900/20 hover:bg-violet-800 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{submitLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {submitted && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{confirmationMessage}</span>
        </div>
      )}
    </form>
  );
}
