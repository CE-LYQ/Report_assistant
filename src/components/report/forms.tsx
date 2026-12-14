import { AreaField, CoordField, DateTimeField, FuelGrid, Kicker, TextField } from "@/components/report/controls";
import {
  CON_KEYS,
  FUEL_LABELS,
  LIFTED_KEYS,
  MANUAL,
  type M03,
  type M05,
  type M07,
  type M09,
} from "@/lib/report/model";

export function M09Form({ value, onChange }: { value: M09; onChange: (next: M09) => void }) {
  const set = <K extends keyof M09>(key: K, next: M09[K]) => onChange({ ...value, [key]: next });
  return (
    <div className="grid gap-3">
      <Kicker>Position</Kicker>
      <DateTimeField label="UTC" value={value.utc} onChange={(utc) => set("utc", utc)} />
      <CoordField
        label="LAT"
        deg={value.latDeg}
        min={value.latMin}
        dir={value.latDir}
        dirs={["N", "S"]}
        onDeg={(latDeg) => set("latDeg", latDeg)}
        onMin={(latMin) => set("latMin", latMin)}
        onDir={(latDir) => set("latDir", latDir)}
      />
      <CoordField
        label="LONG"
        deg={value.longDeg}
        min={value.longMin}
        dir={value.longDir}
        dirs={["E", "W"]}
        onDeg={(longDeg) => set("longDeg", longDeg)}
        onMin={(longMin) => set("longMin", longMin)}
        onDir={(longDir) => set("longDir", longDir)}
      />
      <Kicker>Passage</Kicker>
      <TextField label="AS / AR" value={value.asAr} onChange={(asAr) => set("asAr", asAr)} />
      <TextField label="T COURSE" value={value.course} inputMode="decimal" onChange={(course) => set("course", course)} />
      <TextField label="WD / WF / SSC" value={value.wdWfSsc} onChange={(wdWfSsc) => set("wdWfSsc", wdWfSsc)} />
      <TextField label="DTG" value={value.dtg} inputMode="decimal" onChange={(dtg) => set("dtg", dtg)} />
      <TextField label="DEST" value={value.dest} onChange={(dest) => set("dest", dest)} />
      <DateTimeField label="ETA" value={value.eta} onChange={(eta) => set("eta", eta)} />
      <Kicker>Bunkers</Kicker>
      <FuelGrid
        keys={CON_KEYS}
        labels={FUEL_LABELS}
        secondLabel="CON"
        fuels={value.fuels}
        onChange={(key, side, next) =>
          onChange({ ...value, fuels: { ...value.fuels, [key]: { ...value.fuels[key], [side]: next } } })
        }
      />
      <TextField label="Remark" value={value.remark} onChange={(remark) => set("remark", remark)} />
    </div>
  );
}

export function M07Form({ value, onChange }: { value: M07; onChange: (next: M07) => void }) {
  const set = <K extends keyof M07>(key: K, next: M07[K]) => onChange({ ...value, [key]: next });
  return (
    <div className="grid gap-3">
      <Kicker>Departure</Kicker>
      <TextField label="LEFT" value={value.left} onChange={(left) => set("left", left)} />
      <TextField label="LOC" value={value.loc} onChange={(loc) => set("loc", loc)} />
      <DateTimeField label="DATE TIME LT" value={value.dateTime} onChange={(dateTime) => set("dateTime", dateTime)} />
      <TextField label="MANOUEVRING" value={value.manoeuvring} onChange={(manoeuvring) => set("manoeuvring", manoeuvring)} />
      <TextField label="TOTAL SHORE DELAY" value={value.shoreDelay} onChange={(shoreDelay) => set("shoreDelay", shoreDelay)} />
      <DateTimeField label="SOP" value={value.sop} onChange={(sop) => set("sop", sop)} />
      <TextField label="DEST" value={value.dest} onChange={(dest) => set("dest", dest)} />
      <DateTimeField label="ETA" value={value.eta} onChange={(eta) => set("eta", eta)} />
      <TextField label="DEP DRAFT (F/A)" value={value.draft} onChange={(draft) => set("draft", draft)} />
      <Kicker>Bunkers</Kicker>
      <FuelGrid
        keys={LIFTED_KEYS}
        labels={FUEL_LABELS}
        secondLabel="LIFTED"
        fuels={value.fuels}
        onChange={(key, side, next) =>
          onChange({ ...value, fuels: { ...value.fuels, [key]: { ...value.fuels[key], [side]: next } } })
        }
      />
      <Kicker>Figures</Kicker>
      <TextField label="SHORE FIGURE" value={value.shore} onChange={(shore) => set("shore", shore)} />
      <TextField label="SHIP FIGURE" value={value.ship} onChange={(ship) => set("ship", ship)} />
      <TextField label="BOL" value={value.bol} onChange={(bol) => set("bol", bol)} />
      <TextField label="Remark" value={value.remark} onChange={(remark) => set("remark", remark)} />
    </div>
  );
}

export function M05Form({ value, onChange }: { value: M05; onChange: (next: M05) => void }) {
  const set = <K extends keyof M05>(key: K, next: M05[K]) => onChange({ ...value, [key]: next });
  return (
    <div className="grid gap-3">
      <Kicker>Port</Kicker>
      <TextField label="LOC" value={value.loc} onChange={(loc) => set("loc", loc)} />
      <DateTimeField label="DATE TIME LT" value={value.dateTime} onChange={(dateTime) => set("dateTime", dateTime)} />
      <DateTimeField label="ARVD" value={value.arvd} onChange={(arvd) => set("arvd", arvd)} />
      <DateTimeField label="BERTHED/ETB" value={value.berthed} onChange={(berthed) => set("berthed", berthed)} />
      <DateTimeField label="COMM LOAD/DIS" value={value.comm} onChange={(comm) => set("comm", comm)} />
      <TextField label="LOAD/DIS TIME LAST" value={value.timeLast} onChange={(timeLast) => set("timeLast", timeLast)} />
      <TextField label="TTL CGO LOAD/DIS" value={value.ttlCgo} onChange={(ttlCgo) => set("ttlCgo", ttlCgo)} />
      <TextField label="GANGS" value={value.gangs} onChange={(gangs) => set("gangs", gangs)} />
      <TextField label="RAINS/STOPPAGE" value={value.rains} onChange={(rains) => set("rains", rains)} />
      <TextField label="WEATHER/FORECAST" value={value.weather} onChange={(weather) => set("weather", weather)} />
      <Kicker>Cargo</Kicker>
      <AreaField label="Cargo details" value={value.cargo} onChange={(cargo) => set("cargo", cargo)} />
      <DateTimeField label="ETC" value={value.etc} onChange={(etc) => set("etc", etc)} />
      <DateTimeField label="ETD" value={value.etd} onChange={(etd) => set("etd", etd)} />
      <Kicker>Bunkers</Kicker>
      <FuelGrid
        keys={CON_KEYS}
        labels={FUEL_LABELS}
        secondLabel="CON"
        fuels={value.fuels}
        onChange={(key, side, next) =>
          onChange({ ...value, fuels: { ...value.fuels, [key]: { ...value.fuels[key], [side]: next } } })
        }
      />
      <TextField label="Remark" value={value.remark} onChange={(remark) => set("remark", remark)} />
    </div>
  );
}

export function M03Form({ value, onChange }: { value: M03; onChange: (next: M03) => void }) {
  const set = <K extends keyof M03>(key: K, next: M03[K]) => onChange({ ...value, [key]: next });
  return (
    <div className="grid gap-3">
      <Kicker>Arrival</Kicker>
      <TextField label="LOC" value={value.loc} onChange={(loc) => set("loc", loc)} />
      <DateTimeField label="EOP DATE TIME LT" value={value.eop} onChange={(eop) => set("eop", eop)} />
      <DateTimeField label="DRIF./ANCH." value={value.drif} onChange={(drif) => set("drif", drif)} />
      <TextField label="ESTIMATE SHORE DELAY" value={value.shoreDelay} onChange={(shoreDelay) => set("shoreDelay", shoreDelay)} />
      <TextField label="SHIP DELAY" value={value.shipDelay} onChange={(shipDelay) => set("shipDelay", shipDelay)} />
      <DateTimeField label="ETB" value={value.etb} onChange={(etb) => set("etb", etb)} />
      <DateTimeField label="ETC" value={value.etc} onChange={(etc) => set("etc", etc)} />
      <Kicker>ROB</Kicker>
      {CON_KEYS.map((key) => (
        <TextField
          key={key}
          label={`${FUEL_LABELS[key]} (ROB)`}
          value={value.robs[key]}
          inputMode="decimal"
          onChange={(next) => onChange({ ...value, robs: { ...value.robs, [key]: next } })}
        />
      ))}
      <TextField label="Remark" value={value.remark} onChange={(remark) => set("remark", remark)} />
    </div>
  );
}

export function Manual() {
  return (
    <article className="grid gap-5 rounded-lg border border-line bg-card px-4 py-5 sm:px-6">
      {MANUAL.map((section) => (
        <section key={section.title} className="grid gap-2">
          <h2 className="text-base font-semibold text-ink">{section.title}</h2>
          {section.body ? <p className="text-sm leading-relaxed text-muted">{section.body}</p> : null}
          {section.steps ? (
            <ol className="grid list-decimal gap-2 pl-5 text-sm leading-relaxed text-ink">
              {section.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
        </section>
      ))}
      <p className="text-sm text-muted">Powered by Technical@century.com.sg · 13 Dec 2026</p>
    </article>
  );
}
