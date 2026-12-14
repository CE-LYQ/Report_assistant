import { useEffect, useMemo, useState } from "react";
import { Anchor, Copy, Mail } from "lucide-react";
import { M03Form, M05Form, M07Form, M09Form, Manual } from "@/components/report/forms";
import { buildReport, type BuiltReport } from "@/lib/report/generate";
import {
  APP_VERSION,
  RECIPIENT,
  TABS,
  VESSELS,
  createDraft,
  resetTab,
  stampDates,
  withTab,
  type Draft,
  type ReportTab,
} from "@/lib/report/model";

type Status = { tone: "ok" | "error"; text: string } | null;

export function Desk() {
  const [draft, setDraft] = useState(createDraft);
  const [status, setStatus] = useState<Status>(null);
  const built = useMemo(() => buildReport(draft), [draft]);

  useEffect(() => {
    setDraft((current) => stampDates(current));
  }, []);

  function onTab(tab: ReportTab) {
    setDraft((current) => withTab(current, tab));
  }

  async function deliver(openMail: boolean) {
    const report = buildReport(draft);
    if (report.error) {
      setStatus({ tone: "error", text: report.error });
      return;
    }
    const copied = await copyText(report.text);
    if (openMail) openDraft(draft.cc, report);
    setStatus({ tone: copied ? "ok" : "error", text: deliveryMessage(openMail, copied) });
  }

  const mailReady = draft.tab !== "MANUAL";

  return (
    <div className="min-h-dvh">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-40 lg:pt-8">
        <header className="flex items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-sea">
              <Anchor className="size-4" aria-hidden="true" />
              CENTURY
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl">Vessel Report Assistant</h1>
            <p className="mt-1 text-sm text-muted">Noon, SOP, in-port, and end-of-passage messages.</p>
          </div>
          <p className="shrink-0 text-sm text-muted">Ver {APP_VERSION}</p>
        </header>

        <div className="mt-5 grid gap-4 rounded-lg border border-sea/25 bg-wash px-4 py-4 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-sea">VESSEL (CODE)</span>
            <input
              className="control"
              list="vessel-codes"
              placeholder="Select or type"
              autoComplete="off"
              value={draft.vessel}
              onChange={(event) => setDraft((current) => ({ ...current, vessel: event.target.value }))}
            />
            <datalist id="vessel-codes">
              {VESSELS.map((code) => (
                <option key={code} value={code} />
              ))}
            </datalist>
          </label>
          <label className="grid gap-1.5">
            <span className="text-sm font-semibold text-sea">MMM (TYPE)</span>
            <input
              className="control"
              value={draft.mmm}
              onChange={(event) => setDraft((current) => ({ ...current, mmm: event.target.value }))}
            />
          </label>
        </div>

        <div className="tablist mt-5" role="tablist" aria-label="Report type">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={draft.tab === tab.id}
              className={draft.tab === tab.id ? "tab-btn tab-btn-active" : "tab-btn"}
              onClick={() => onTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-5">
          {draft.tab === "MANUAL" ? (
            <Manual />
          ) : (
            <div className="grid items-start gap-6 lg:grid-cols-5">
              <div className="grid gap-4 lg:col-span-3">
                <ReportForm draft={draft} onDraft={setDraft} />
                <button
                  type="button"
                  className="justify-self-start text-sm font-medium text-muted hover:text-ink"
                  onClick={() => setDraft((current) => resetTab(current))}
                >
                  Reset this report
                </button>
              </div>
              <div className="lg:col-span-2">
                <Preview report={built} cc={draft.cc} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-3">
          {status ? (
            <p className={status.tone === "error" ? "mb-2 text-sm font-medium text-signal" : "mb-2 text-sm font-medium text-sea"} role={status.tone === "error" ? "alert" : "status"}>
              {status.text}
            </p>
          ) : null}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="flex min-w-0 flex-1 items-center gap-3">
              <span className="shrink-0 text-sm font-medium text-ink">CC email</span>
              <input
                className="control"
                type="email"
                inputMode="email"
                placeholder="Optional"
                value={draft.cc}
                onChange={(event) => setDraft((current) => ({ ...current, cc: event.target.value }))}
              />
            </label>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
              <button type="button" className="btn btn-secondary" disabled={!mailReady} onClick={() => void deliver(false)}>
                <Copy className="size-4" aria-hidden="true" />
                Copy
              </button>
              <button type="button" className="btn btn-primary" disabled={!mailReady} onClick={() => void deliver(true)}>
                <Mail className="size-4" aria-hidden="true" />
                Draft email
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportForm({ draft, onDraft }: { draft: Draft; onDraft: (next: Draft) => void }) {
  if (draft.tab === "M09") return <M09Form value={draft.m09} onChange={(m09) => onDraft({ ...draft, m09 })} />;
  if (draft.tab === "M07") return <M07Form value={draft.m07} onChange={(m07) => onDraft({ ...draft, m07 })} />;
  if (draft.tab === "M05") return <M05Form value={draft.m05} onChange={(m05) => onDraft({ ...draft, m05 })} />;
  if (draft.tab === "M03") return <M03Form value={draft.m03} onChange={(m03) => onDraft({ ...draft, m03 })} />;
  return null;
}

function Preview({ report, cc }: { report: BuiltReport; cc: string }) {
  const ccText = cc.trim();
  return (
    <aside className="preview-pane bg-ink p-4 text-paper lg:p-5" aria-label="Exact report message">
      <p className="text-xs font-semibold tracking-widest text-paper/60">SUBJECT</p>
      <p className="mt-1 font-mono text-sm break-words">{report.subject}</p>
      <p className="mt-3 text-xs font-semibold tracking-widest text-paper/60">TO</p>
      <p className="mt-1 font-mono text-sm break-words">
        {RECIPIENT}
        {ccText ? ` · CC ${ccText}` : ""}
      </p>
      <div className="my-4 border-t border-paper/15" />
      <pre id="report-text" className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words">{report.text}</pre>
    </aside>
  );
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const node = document.getElementById("report-text");
    if (!node) return false;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    return false;
  }
}

function openDraft(cc: string, report: BuiltReport) {
  const copy = cc.trim();
  const href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(report.text)}${copy ? `&cc=${encodeURIComponent(copy)}` : ""}`;
  window.location.href = href;
}

function deliveryMessage(openMail: boolean, copied: boolean): string {
  if (openMail && copied) return "Copied. Your email app should open with the draft.";
  if (openMail) return "Email draft opened. Copy failed — the message is selected in the preview.";
  if (copied) return "Copied.";
  return "Couldn't copy. The message is selected in the preview.";
}
