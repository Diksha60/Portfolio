import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border border-rule-strong bg-paper px-4 py-3 text-base text-ink placeholder:text-muted transition-colors focus:border-tone focus:outline-2 focus:outline-offset-0 focus:outline-tone aria-[invalid=true]:border-danger";

type Common = { label: string; name: string; error?: string[]; hint?: ReactNode; className?: string };

function Wrapper({ label, name, error, hint, className, children }: Common & { children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error?.length ? (
        <p id={`${name}-error`} className="text-sm font-medium text-danger">
          {error[0]}
        </p>
      ) : hint ? (
        <p id={`${name}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(name: string, error?: string[], hint?: ReactNode) {
  return error?.length ? `${name}-error` : hint ? `${name}-hint` : undefined;
}

export function TextField({
  label,
  name,
  error,
  hint,
  className,
  ...props
}: Common & Omit<InputHTMLAttributes<HTMLInputElement>, "name">) {
  return (
    <Wrapper label={label} name={name} error={error} hint={hint} className={className}>
      <input
        id={name}
        name={name}
        aria-invalid={error?.length ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={control}
        {...props}
      />
    </Wrapper>
  );
}

export function TextArea({
  label,
  name,
  error,
  hint,
  className,
  ...props
}: Common & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name">) {
  return (
    <Wrapper label={label} name={name} error={error} hint={hint} className={className}>
      <textarea
        id={name}
        name={name}
        aria-invalid={error?.length ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={cn(control, "min-h-32 leading-relaxed")}
        {...props}
      />
    </Wrapper>
  );
}

export function SelectField({
  label,
  name,
  error,
  hint,
  className,
  children,
  ...props
}: Common & Omit<SelectHTMLAttributes<HTMLSelectElement>, "name">) {
  return (
    <Wrapper label={label} name={name} error={error} hint={hint} className={className}>
      <select
        id={name}
        name={name}
        aria-invalid={error?.length ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className={control}
        {...props}
      >
        {children}
      </select>
    </Wrapper>
  );
}

export function Checkbox({ label, name, defaultChecked, hint }: { label: string; name: string; defaultChecked?: boolean; hint?: string }) {
  return (
    <label htmlFor={name} className="flex cursor-pointer items-start gap-3">
      <input
        id={name}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 accent-[var(--accent)]"
      />
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        {hint ? <span className="block text-xs text-muted">{hint}</span> : null}
      </span>
    </label>
  );
}
