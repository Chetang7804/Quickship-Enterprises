import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export interface FormFieldDef {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  type?: 'text' | 'email' | 'tel';
  inputMode?: 'text' | 'numeric' | 'tel' | 'email';
  multiline?: boolean;
  full?: boolean;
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    fields.forEach((f) => {
      const value = (formData.get(f.name) || '').toString().trim();
      if (f.required && !value) {
        nextErrors[f.name] = `Enter your ${f.label.toLowerCase()}.`;
      } else if (value && f.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) {
        nextErrors[f.name] = 'Enter a valid email address.';
      } else if (
        value &&
        f.name === 'phone' &&
        !/^[0-9+\s-]{7,15}$/.test(value)
      ) {
        nextErrors[f.name] = 'Enter a valid phone number.';
      } else if (value && f.name === 'pin' && !/^[0-9]{6}$/.test(value)) {
        nextErrors[f.name] = 'Enter a 6-digit pin code.';
      }
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      e.currentTarget.reset();
    } else {
      setSubmitted(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div
        className={
          layout === 'row'
            ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 items-end'
            : 'grid grid-cols-1 gap-4 sm:grid-cols-2'
        }
      >
        {fields.map((field) => {
          const hasError = Boolean(errors[field.name]);
          return (
            <div
              key={field.name}
              className={
                field.full && layout === 'stack' ? 'sm:col-span-2' : ''
              }
            >
              <label
                htmlFor={`qs-${field.name}`}
                className="block text-xs font-semibold text-[#1E0B3B] mb-1.5"
              >
                {field.label}
                {field.required && <span className="text-violet-600 ml-0.5">*</span>}
              </label>
              {field.multiline ? (
                <textarea
                  id={`qs-${field.name}`}
                  name={field.name}
                  rows={4}
                  placeholder={field.placeholder}
                  aria-invalid={hasError}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1E0B3B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/20 ${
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
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1E0B3B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/20 ${
                    hasError
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-violet-200 bg-violet-50/30 focus:border-violet-600 focus:bg-white'
                  }`}
                />
              )}
              {hasError && (
                <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                  {errors[field.name]}
                </p>
              )}
            </div>
          );
        })}

        <div className={layout === 'stack' ? 'sm:col-span-2 pt-1' : ''}>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-violet-900/15 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 transition-colors whitespace-nowrap cursor-pointer"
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
