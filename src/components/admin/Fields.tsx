"use client";

import type { ComponentProps } from "react";
import { Checkbox, SelectField, TextArea, TextField } from "@/components/forms/Field";
import { cn } from "@/lib/utils";
import { useFormResult } from "./AdminForm";

/** Admin inputs that read their error + last submitted value from the form context. */
function useField(name: string, defaultValue?: string | number | null) {
  const state = useFormResult();
  const echoed = state.values?.[name];
  return {
    error: state.fieldErrors?.[name],
    value: echoed ?? (defaultValue === null || defaultValue === undefined ? "" : String(defaultValue)),
    // Re-mount uncontrolled inputs when a failed submit echoes values back.
    key: state.values ? `${name}-echo-${JSON.stringify(state.values).length}` : name,
  };
}

type Base = { name: string; label: string; hint?: string; full?: boolean };

export function AText({ name, label, hint, full, defaultValue, ...rest }: Base & Omit<ComponentProps<"input">, "name" | "defaultValue"> & { defaultValue?: string | number | null }) {
  const f = useField(name, defaultValue);
  return (
    <TextField key={f.key} name={name} label={label} hint={hint} error={f.error} defaultValue={f.value} className={cn(full && "sm:col-span-2")} {...rest} />
  );
}

export function AArea({ name, label, hint, full = true, defaultValue, rows = 4, mono, ...rest }: Base & Omit<ComponentProps<"textarea">, "name" | "defaultValue"> & { defaultValue?: string | null; mono?: boolean }) {
  const f = useField(name, defaultValue);
  return (
    <TextArea
      key={f.key}
      name={name}
      label={label}
      hint={hint}
      error={f.error}
      defaultValue={f.value}
      rows={rows}
      className={cn(full && "sm:col-span-2", mono && "[&_textarea]:font-mono [&_textarea]:text-sm")}
      {...rest}
    />
  );
}

export function ASelect({ name, label, hint, full, defaultValue, options }: Base & { defaultValue?: string; options: { value: string; label: string }[] }) {
  const f = useField(name, defaultValue);
  return (
    <SelectField key={f.key} name={name} label={label} hint={hint} error={f.error} defaultValue={f.value} className={cn(full && "sm:col-span-2")}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </SelectField>
  );
}

export function ACheck({ name, label, hint, defaultChecked }: { name: string; label: string; hint?: string; defaultChecked?: boolean }) {
  const state = useFormResult();
  const checked = state.values ? state.values[name] === "on" : defaultChecked;
  return <Checkbox key={state.values ? `${name}-echo` : name} name={name} label={label} hint={hint} defaultChecked={checked} />;
}

/** Shows a form-level error that doesn't belong to a visible field (e.g. nested paths). */
export function NestedErrors({ prefix }: { prefix: string }) {
  const state = useFormResult();
  const errs = Object.entries(state.fieldErrors ?? {}).filter(([k]) => k.startsWith(`${prefix}.`));
  if (!errs.length) return null;
  return (
    <ul className="space-y-1 text-xs text-accent sm:col-span-2">
      {errs.map(([k, v]) => (
        <li key={k}>{v?.[0]}</li>
      ))}
    </ul>
  );
}
