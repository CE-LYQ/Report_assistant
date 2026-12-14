import { crc32, normalizeForCrc } from "@/lib/report/crc";
import {
  CON_KEYS,
  FUEL_LABELS,
  LIFTED_KEYS,
  SIGNATURE,
  type DateTimeValue,
  type Draft,
  type FuelKey,
  type FuelPair,
  type LiftedKey,
} from "@/lib/report/model";

export type BuiltReport = {
  subject: string;
  text: string;
  crc: string;
  error: string | null;
};

function val(value: string): string {
  const trimmed = value.trim();
  return trimmed === "" ? "0" : trimmed;
}

function dt(value: DateTimeValue): string {
  return `${value.date} ${value.time}`;
}

function pairLines(fuels: Record<string, FuelPair>, keys: readonly string[], second: "con" | "lifted"): string {
  return keys
    .map((key) => {
      const pair = fuels[key] ?? { rob: "", second: "" };
      return `${FUEL_LABELS[key as FuelKey]} (ROB / ${second}): ${val(pair.rob)} /${val(pair.second)}`;
    })
    .join("\n");
}

function robLines(robs: Record<FuelKey, string>): string {
  return CON_KEYS.map((key) => `${FUEL_LABELS[key]} (ROB): ${val(robs[key])}`).join("\n");
}

function cargoBlock(raw: string): string {
  return val(raw)
    .split("\n")
    .map((line) => line.trim())
    .join("\n");
}

function finish(lines: string): { text: string; crc: string } {
  const body = lines
    .split("\n")
    .map((line) => line.replace(/\s+$/, ""))
    .join("\n");
  const crc = crc32(normalizeForCrc(body));
  return { crc, text: `${body}\n\n${SIGNATURE}\nCRC32: ${crc}` };
}

function validate(draft: Draft): string | null {
  if (draft.tab === "MANUAL") return "This is the manual page. No email will be generated.";
  if (!draft.vessel.trim()) return "Error: VESSEL(CODE) cannot be empty!";
  if (draft.tab === "M09") {
    const lat = Number.parseFloat(draft.m09.latDeg);
    const lon = Number.parseFloat(draft.m09.longDeg);
    if (Number.isNaN(lat) || lat < 0 || lat > 90) return "Error: LAT Degree must be between 0 and 90!";
    if (Number.isNaN(lon) || lon < 0 || lon > 180) return "Error: LONG Degree must be between 0 and 180!";
  }
  return null;
}

function assemble(draft: Draft): { subject: string; text: string; crc: string } {
  const vessel = draft.vessel.trim();
  const mmm = val(draft.mmm);
  const subject = `${vessel} / ${mmm} / REPORT`;
  const header = `MMM ${vessel} ${mmm}`;
  let lines = "";

  if (draft.tab === "M09") {
    const m = draft.m09;
    const lat = `${val(m.latDeg).padStart(2, "0")}°${val(m.latMin).padStart(3, "0")} ${val(m.latDir)}`;
    const lon = `${val(m.longDeg).padStart(3, "0")}°${val(m.longMin).padStart(3, "0")} ${val(m.longDir)}`;
    lines = [
      header,
      `UTC: ${dt(m.utc)}`,
      `LAT: ${lat}`,
      `LONG: ${lon}`,
      `AS / AR: ${val(m.asAr)}`,
      `T COURSE: ${val(m.course).padStart(3, "0")}`,
      `WD / WF / SSC: ${val(m.wdWfSsc)}`,
      `DTG: ${val(m.dtg)}`,
      `DEST: ${val(m.dest)}`,
      `ETA: ${dt(m.eta)}`,
      pairLines(m.fuels, CON_KEYS, "con"),
      `REMARK: ${val(m.remark)}`,
    ].join("\n");
  } else if (draft.tab === "M07") {
    const m = draft.m07;
    lines = [
      header,
      `LEFT: ${val(m.left)}`,
      `DATE TIME LT: ${dt(m.dateTime)}`,
      `LOC: ${val(m.loc)}`,
      `MANOUEVRING: ${val(m.manoeuvring)}`,
      `TOTAL SHORE DELAY: ${val(m.shoreDelay)}`,
      `SOP: ${dt(m.sop)}`,
      `DEST: ${val(m.dest)}`,
      `ETA: ${dt(m.eta)}`,
      `DEP DRAFT (F/A): ${val(m.draft)}`,
      pairLines(m.fuels as Record<LiftedKey, FuelPair>, LIFTED_KEYS, "lifted"),
      `SHORE FIGURE: ${val(m.shore)}`,
      `SHIP FIGURE: ${val(m.ship)}`,
      `BOL: ${val(m.bol)}`,
      `REMARK: ${val(m.remark)}`,
    ].join("\n");
  } else if (draft.tab === "M05") {
    const m = draft.m05;
    lines = [
      header,
      `LOC: ${val(m.loc)}`,
      `DATE TIME LT: ${dt(m.dateTime)}`,
      `ARVD: ${dt(m.arvd)}`,
      `BERTHED/ETB: ${dt(m.berthed)}`,
      `COMM LOAD/DIS: ${dt(m.comm)}`,
      `LOAD/DIS TIME LAST: ${val(m.timeLast)}`,
      `TTL CGO LOAD/DIS: ${val(m.ttlCgo)}`,
      `GANGS: ${val(m.gangs)}`,
      `RAINS/STOPPAGE/INCIDENT: ${val(m.rains)}`,
      `WEATHER/FORECAST: ${val(m.weather)}`,
      cargoBlock(m.cargo),
      `ETC: ${dt(m.etc)}`,
      `ETD: ${dt(m.etd)}`,
      pairLines(m.fuels, CON_KEYS, "con"),
      `REMARK: ${val(m.remark)}`,
    ].join("\n");
  } else if (draft.tab === "M03") {
    const m = draft.m03;
    lines = [
      header,
      `LOC: ${val(m.loc)}`,
      `EOP DATE TIME LT: ${dt(m.eop)}`,
      `DRIF./ANCH. DATE TIME LT: ${dt(m.drif)}`,
      `ESTIMATE SHORE DELAY: ${val(m.shoreDelay)}`,
      `SHIP DELAY: ${val(m.shipDelay)}`,
      `ETB: ${dt(m.etb)}`,
      `ETC: ${dt(m.etc)}`,
      robLines(m.robs),
      `REMARK: ${val(m.remark)}`,
    ].join("\n");
  }

  const done = finish(lines);
  return { subject, ...done };
}

export function buildReport(draft: Draft): BuiltReport {
  const error = validate(draft);
  if (draft.tab === "MANUAL") return { subject: "", text: "", crc: "", error };
  const built = assemble(draft);
  return { ...built, error };
}
