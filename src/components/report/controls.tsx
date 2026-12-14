import { Fragment, type ReactNode } from "react";
import type { DateTimeValue, FuelPair } from "@/lib/report/model";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

export function Kicker({ children }: { children: string }) {
  return <p className="kicker">{children}</p>;
}

export function TextField({
  label,
  value,
  onChange,
  inputMode = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  inputMode?: "text" | "decimal" | "email";
}) {
  return (
    <Field label={label}>
      <input
        className="control"
        value={value}
        inputMode={inputMode}
        spellCheck={inputMode !== "text"}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}

export function AreaField({
  label,
  value,
  onChange,
  rows = 10,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <Field label={label}>
      <textarea
        className="control font-mono"
        rows={rows}
        value={value}
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
      />
    </Field>
  );
}

export function DateTimeField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: DateTimeValue;
  onChange: (value: DateTimeValue) => void;
}) {
  return (
    <Field label={label}>
      <div className="grid grid-cols-2 gap-2">
        <input
          className="control"
          type="date"
          aria-label={`${label} date`}
          value={value.date}
          onChange={(event) => onChange({ ...value, date: event.target.value })}
        />
        <input
          className="control"
          type="time"
          aria-label={`${label} time`}
          value={value.time}
          onChange={(event) => onChange({ ...value, time: event.target.value })}
        />
      </div>
    </Field>
  );
}

export function CoordField({
  label,
  deg,
  min,
  dir,
  dirs,
  onDeg,
  onMin,
  onDir,
}: {
  label: string;
  deg: string;
  min: string;
  dir: string;
  dirs: readonly string[];
  onDeg: (value: string) => void;
  onMin: (value: string) => void;
  onDir: (value: string) => void;
}) {
  return (
    <Field label={label}>
      <div className="coord-grid">
        <input
          className="control"
          inputMode="numeric"
          aria-label={`${label} degrees`}
          value={deg}
          onChange={(event) => onDeg(event.target.value)}
        />
        <input
          className="control"
          inputMode="decimal"
          aria-label={`${label} minutes`}
          value={min}
          onChange={(event) => onMin(event.target.value)}
        />
        <select
          className="control text-center"
          aria-label={`${label} hemisphere`}
          value={dir}
          onChange={(event) => onDir(event.target.value)}
        >
          {dirs.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </Field>
  );
}

export function FuelGrid<K extends string>({
  keys,
  labels,
  secondLabel,
  fuels,
  onChange,
}: {
  keys: readonly K[];
  labels: Record<K, string>;
  secondLabel: string;
  fuels: Record<K, FuelPair>;
  onChange: (key: K, side: "rob" | "second", value: string) => void;
}) {
  return (
    <div className="fuel-grid">
      <span />
      <span className="text-center text-xs font-semibold tracking-wide text-muted">ROB</span>
      <span />
      <span className="text-center text-xs font-semibold tracking-wide text-muted">{secondLabel}</span>
      {keys.map((key) => (
        <Fragment key={key}>
          <span className="text-sm font-medium text-ink">{labels[key]}</span>
          <input
            className="control text-center"
            inputMode="decimal"
            spellCheck={false}
            aria-label={`${labels[key]} ROB`}
            value={fuels[key].rob}
            onChange={(event) => onChange(key, "rob", event.target.value)}
          />
          <span className="text-center text-sm text-muted" aria-hidden="true">
            /
          </span>
          <input
            className="control text-center"
            inputMode="decimal"
            spellCheck={false}
            aria-label={`${labels[key]} ${secondLabel}`}
            value={fuels[key].second}
            onChange={(event) => onChange(key, "second", event.target.value)}
          />
        </Fragment>
      ))}
    </div>
  );
}
