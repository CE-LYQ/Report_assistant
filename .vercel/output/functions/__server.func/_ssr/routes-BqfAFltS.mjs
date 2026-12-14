import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Anchor, n as Mail, r as Copy } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BqfAFltS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-medium text-ink",
			children: label
		}), children]
	});
}
function Kicker({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "kicker",
		children
	});
}
function TextField({ label, value, onChange, inputMode = "text" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "control",
			value,
			inputMode,
			spellCheck: inputMode !== "text",
			onChange: (event) => onChange(event.target.value)
		})
	});
}
function AreaField({ label, value, onChange, rows = 10 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			className: "control font-mono",
			rows,
			value,
			spellCheck: false,
			onChange: (event) => onChange(event.target.value)
		})
	});
}
function DateTimeField({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "control",
				type: "date",
				"aria-label": `${label} date`,
				value: value.date,
				onChange: (event) => onChange({
					...value,
					date: event.target.value
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "control",
				type: "time",
				"aria-label": `${label} time`,
				value: value.time,
				onChange: (event) => onChange({
					...value,
					time: event.target.value
				})
			})]
		})
	});
}
function CoordField({ label, deg, min, dir, dirs, onDeg, onMin, onDir }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "coord-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "control",
					inputMode: "numeric",
					"aria-label": `${label} degrees`,
					value: deg,
					onChange: (event) => onDeg(event.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "control",
					inputMode: "decimal",
					"aria-label": `${label} minutes`,
					value: min,
					onChange: (event) => onMin(event.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "control text-center",
					"aria-label": `${label} hemisphere`,
					value: dir,
					onChange: (event) => onDir(event.target.value),
					children: dirs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: item,
						children: item
					}, item))
				})
			]
		})
	});
}
function FuelGrid({ keys, labels, secondLabel, fuels, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fuel-grid",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-center text-xs font-semibold tracking-wide text-muted",
				children: "ROB"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-center text-xs font-semibold tracking-wide text-muted",
				children: secondLabel
			}),
			keys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium text-ink",
					children: labels[key]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "control text-center",
					inputMode: "decimal",
					spellCheck: false,
					"aria-label": `${labels[key]} ROB`,
					value: fuels[key].rob,
					onChange: (event) => onChange(key, "rob", event.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-center text-sm text-muted",
					"aria-hidden": "true",
					children: "/"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "control text-center",
					inputMode: "decimal",
					spellCheck: false,
					"aria-label": `${labels[key]} ${secondLabel}`,
					value: fuels[key].second,
					onChange: (event) => onChange(key, "second", event.target.value)
				})
			] }, key))
		]
	});
}
var VESSELS = [
	"ZO",
	"NI",
	"GR"
];
var RECIPIENT = "management@century.com.sg";
var APP_VERSION = "V1.0.1";
var SIGNATURE = "Generated by Report Assistant v1.0.1";
var CON_KEYS = [
	"hsfo",
	"vlsfo",
	"ulsmgo",
	"fw",
	"cyl_hs",
	"cyl_ls",
	"me_lo",
	"ge_lo"
];
var LIFTED_KEYS = [
	"hsfo",
	"vlsfo",
	"ulsmgo",
	"fw"
];
var FUEL_LABELS = {
	hsfo: "HSFO",
	vlsfo: "VLSFO",
	ulsmgo: "ULSMGO",
	fw: "FW",
	cyl_hs: "ME/CYL HS",
	cyl_ls: "ME/CYL LS",
	me_lo: "ME/LO",
	ge_lo: "GE/LO"
};
var TABS = [
	{
		id: "M09",
		label: "M09 Noon"
	},
	{
		id: "M07",
		label: "M07 SOP"
	},
	{
		id: "M05",
		label: "M05 InPORT"
	},
	{
		id: "M03",
		label: "M03 EOP"
	},
	{
		id: "MANUAL",
		label: "Manual"
	}
];
var CARGO_DEFAULT = `(TOT/LOAD-DIS/REMAINED)
1: 0 / 0 / 0
2: 0 / 0 / 0
3: 0 / 0 / 0
4: 0 / 0 / 0
5: 0 / 0 / 0
6: 0 / 0 / 0
7: 0 / 0 / 0
8: 0 / 0 / 0
9: 0 / 0 / 0
TOT: 0 / 0 / 0`;
var MANUAL = [
	{
		title: "What it does",
		body: "Fill in a noon, SOP, in-port, or EOP report on this page. The desk formats the message itself — there is no separate template. Draft email opens the default mail app with the recipient, subject, and body filled in. The panel beside the form is the exact text."
	},
	{
		title: "Reports",
		body: "M09 Noon, M07 SOP, M05 InPORT, and M03 EOP. Latitude degrees are padded to 2 digits, longitude degrees to 3, minutes to 3 (for example 04°015 N and 004°015 E), and course to 3 digits. After the body, a CRC32 line is added so the office can confirm the text survived the mail client. The check ignores blank lines and line-ending changes."
	},
	{
		title: "How to send",
		steps: [
			"Enter the vessel code. ZO, NI, and GR are listed; any other code can be typed.",
			"Open the matching tab. That also sets MMM type. You can still edit the type before sending.",
			"Fill the fields. Use the date and time pickers.",
			"Add a CC address if someone else should receive the draft.",
			"Read the message panel. It is what will be copied and mailed.",
			"Copy, or Draft email. The draft is addressed to management@century.com.sg."
		]
	},
	{
		title: "Checks",
		body: "Vessel code is required. On M09, latitude degrees must be from 0 to 90 and longitude degrees from 0 to 180. A mail app has to be available on the device, or the draft window will not open — the message stays on screen either way."
	}
];
var blankTime = () => ({
	date: "",
	time: ""
});
function pairs(keys) {
	return Object.fromEntries(keys.map((key) => [key, {
		rob: "0",
		second: "0"
	}]));
}
function robMap() {
	return Object.fromEntries(CON_KEYS.map((key) => [key, "0"]));
}
function createDraft() {
	return {
		vessel: "",
		mmm: "M09",
		cc: "",
		tab: "M09",
		m09: {
			utc: blankTime(),
			eta: blankTime(),
			latDeg: "0",
			latMin: "0",
			latDir: "N",
			longDeg: "0",
			longMin: "0",
			longDir: "E",
			asAr: "0 / 0",
			course: "0",
			wdWfSsc: "0 / 0 / 0",
			dtg: "0",
			dest: "SINGAPORE",
			fuels: pairs(CON_KEYS),
			remark: "NIL"
		},
		m07: {
			left: "BERTH",
			loc: "SGSIN",
			dateTime: blankTime(),
			manoeuvring: "0",
			shoreDelay: "NIL",
			sop: blankTime(),
			dest: "SINGAPORE",
			eta: blankTime(),
			draft: "0 / 0",
			fuels: pairs(LIFTED_KEYS),
			shore: "0",
			ship: "0",
			bol: "0",
			remark: "NIL"
		},
		m05: {
			loc: "SGSIN",
			dateTime: blankTime(),
			arvd: blankTime(),
			berthed: blankTime(),
			comm: blankTime(),
			timeLast: "0 / 0",
			ttlCgo: "0",
			gangs: "0",
			rains: "NONE",
			weather: "SUNNY/SUNNY",
			cargo: CARGO_DEFAULT,
			etc: blankTime(),
			etd: blankTime(),
			fuels: pairs(CON_KEYS),
			remark: "NIL"
		},
		m03: {
			loc: "SGSIN",
			eop: blankTime(),
			drif: blankTime(),
			shoreDelay: "NIL",
			shipDelay: "NIL",
			etb: blankTime(),
			etc: blankTime(),
			robs: robMap(),
			remark: "NIL"
		}
	};
}
/** Local calendar date and time. UTC via toISOString() is yesterday before 08:00 in UTC+8. */
function localStamp(now = /* @__PURE__ */ new Date()) {
	const pad = (n) => String(n).padStart(2, "0");
	return {
		date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
		time: `${pad(now.getHours())}:${pad(now.getMinutes())}`
	};
}
function stampDates(draft, now = localStamp()) {
	const fill = (dt) => ({
		date: dt.date || now.date,
		time: dt.time || now.time
	});
	return {
		...draft,
		m09: {
			...draft.m09,
			utc: fill(draft.m09.utc),
			eta: fill(draft.m09.eta)
		},
		m07: {
			...draft.m07,
			dateTime: fill(draft.m07.dateTime),
			sop: fill(draft.m07.sop),
			eta: fill(draft.m07.eta)
		},
		m05: {
			...draft.m05,
			dateTime: fill(draft.m05.dateTime),
			arvd: fill(draft.m05.arvd),
			berthed: fill(draft.m05.berthed),
			comm: fill(draft.m05.comm),
			etc: fill(draft.m05.etc),
			etd: fill(draft.m05.etd)
		},
		m03: {
			...draft.m03,
			eop: fill(draft.m03.eop),
			drif: fill(draft.m03.drif),
			etb: fill(draft.m03.etb),
			etc: fill(draft.m03.etc)
		}
	};
}
function withTab(draft, tab) {
	return {
		...draft,
		tab,
		mmm: tab === "MANUAL" ? "" : tab
	};
}
function resetTab(draft) {
	const fresh = stampDates(createDraft());
	switch (draft.tab) {
		case "M09": return {
			...draft,
			m09: fresh.m09
		};
		case "M07": return {
			...draft,
			m07: fresh.m07
		};
		case "M05": return {
			...draft,
			m05: fresh.m05
		};
		case "M03": return {
			...draft,
			m03: fresh.m03
		};
		default: return draft;
	}
}
function M09Form({ value, onChange }) {
	const set = (key, next) => onChange({
		...value,
		[key]: next
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Position" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "UTC",
				value: value.utc,
				onChange: (utc) => set("utc", utc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoordField, {
				label: "LAT",
				deg: value.latDeg,
				min: value.latMin,
				dir: value.latDir,
				dirs: ["N", "S"],
				onDeg: (latDeg) => set("latDeg", latDeg),
				onMin: (latMin) => set("latMin", latMin),
				onDir: (latDir) => set("latDir", latDir)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoordField, {
				label: "LONG",
				deg: value.longDeg,
				min: value.longMin,
				dir: value.longDir,
				dirs: ["E", "W"],
				onDeg: (longDeg) => set("longDeg", longDeg),
				onMin: (longMin) => set("longMin", longMin),
				onDir: (longDir) => set("longDir", longDir)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Passage" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "AS / AR",
				value: value.asAr,
				onChange: (asAr) => set("asAr", asAr)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "T COURSE",
				value: value.course,
				inputMode: "decimal",
				onChange: (course) => set("course", course)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "WD / WF / SSC",
				value: value.wdWfSsc,
				onChange: (wdWfSsc) => set("wdWfSsc", wdWfSsc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "DTG",
				value: value.dtg,
				inputMode: "decimal",
				onChange: (dtg) => set("dtg", dtg)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "DEST",
				value: value.dest,
				onChange: (dest) => set("dest", dest)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ETA",
				value: value.eta,
				onChange: (eta) => set("eta", eta)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Bunkers" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FuelGrid, {
				keys: CON_KEYS,
				labels: FUEL_LABELS,
				secondLabel: "CON",
				fuels: value.fuels,
				onChange: (key, side, next) => onChange({
					...value,
					fuels: {
						...value.fuels,
						[key]: {
							...value.fuels[key],
							[side]: next
						}
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "Remark",
				value: value.remark,
				onChange: (remark) => set("remark", remark)
			})
		]
	});
}
function M07Form({ value, onChange }) {
	const set = (key, next) => onChange({
		...value,
		[key]: next
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Departure" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "LEFT",
				value: value.left,
				onChange: (left) => set("left", left)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "LOC",
				value: value.loc,
				onChange: (loc) => set("loc", loc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "DATE TIME LT",
				value: value.dateTime,
				onChange: (dateTime) => set("dateTime", dateTime)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "MANOUEVRING",
				value: value.manoeuvring,
				onChange: (manoeuvring) => set("manoeuvring", manoeuvring)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "TOTAL SHORE DELAY",
				value: value.shoreDelay,
				onChange: (shoreDelay) => set("shoreDelay", shoreDelay)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "SOP",
				value: value.sop,
				onChange: (sop) => set("sop", sop)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "DEST",
				value: value.dest,
				onChange: (dest) => set("dest", dest)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ETA",
				value: value.eta,
				onChange: (eta) => set("eta", eta)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "DEP DRAFT (F/A)",
				value: value.draft,
				onChange: (draft) => set("draft", draft)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Bunkers" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FuelGrid, {
				keys: LIFTED_KEYS,
				labels: FUEL_LABELS,
				secondLabel: "LIFTED",
				fuels: value.fuels,
				onChange: (key, side, next) => onChange({
					...value,
					fuels: {
						...value.fuels,
						[key]: {
							...value.fuels[key],
							[side]: next
						}
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Figures" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "SHORE FIGURE",
				value: value.shore,
				onChange: (shore) => set("shore", shore)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "SHIP FIGURE",
				value: value.ship,
				onChange: (ship) => set("ship", ship)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "BOL",
				value: value.bol,
				onChange: (bol) => set("bol", bol)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "Remark",
				value: value.remark,
				onChange: (remark) => set("remark", remark)
			})
		]
	});
}
function M05Form({ value, onChange }) {
	const set = (key, next) => onChange({
		...value,
		[key]: next
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Port" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "LOC",
				value: value.loc,
				onChange: (loc) => set("loc", loc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "DATE TIME LT",
				value: value.dateTime,
				onChange: (dateTime) => set("dateTime", dateTime)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ARVD",
				value: value.arvd,
				onChange: (arvd) => set("arvd", arvd)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "BERTHED/ETB",
				value: value.berthed,
				onChange: (berthed) => set("berthed", berthed)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "COMM LOAD/DIS",
				value: value.comm,
				onChange: (comm) => set("comm", comm)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "LOAD/DIS TIME LAST",
				value: value.timeLast,
				onChange: (timeLast) => set("timeLast", timeLast)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "TTL CGO LOAD/DIS",
				value: value.ttlCgo,
				onChange: (ttlCgo) => set("ttlCgo", ttlCgo)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "GANGS",
				value: value.gangs,
				onChange: (gangs) => set("gangs", gangs)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "RAINS/STOPPAGE",
				value: value.rains,
				onChange: (rains) => set("rains", rains)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "WEATHER/FORECAST",
				value: value.weather,
				onChange: (weather) => set("weather", weather)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Cargo" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaField, {
				label: "Cargo details",
				value: value.cargo,
				onChange: (cargo) => set("cargo", cargo)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ETC",
				value: value.etc,
				onChange: (etc) => set("etc", etc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ETD",
				value: value.etd,
				onChange: (etd) => set("etd", etd)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Bunkers" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FuelGrid, {
				keys: CON_KEYS,
				labels: FUEL_LABELS,
				secondLabel: "CON",
				fuels: value.fuels,
				onChange: (key, side, next) => onChange({
					...value,
					fuels: {
						...value.fuels,
						[key]: {
							...value.fuels[key],
							[side]: next
						}
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "Remark",
				value: value.remark,
				onChange: (remark) => set("remark", remark)
			})
		]
	});
}
function M03Form({ value, onChange }) {
	const set = (key, next) => onChange({
		...value,
		[key]: next
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "Arrival" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "LOC",
				value: value.loc,
				onChange: (loc) => set("loc", loc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "EOP DATE TIME LT",
				value: value.eop,
				onChange: (eop) => set("eop", eop)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "DRIF./ANCH.",
				value: value.drif,
				onChange: (drif) => set("drif", drif)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "ESTIMATE SHORE DELAY",
				value: value.shoreDelay,
				onChange: (shoreDelay) => set("shoreDelay", shoreDelay)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "SHIP DELAY",
				value: value.shipDelay,
				onChange: (shipDelay) => set("shipDelay", shipDelay)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ETB",
				value: value.etb,
				onChange: (etb) => set("etb", etb)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateTimeField, {
				label: "ETC",
				value: value.etc,
				onChange: (etc) => set("etc", etc)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kicker, { children: "ROB" }),
			CON_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: `${FUEL_LABELS[key]} (ROB)`,
				value: value.robs[key],
				inputMode: "decimal",
				onChange: (next) => onChange({
					...value,
					robs: {
						...value.robs,
						[key]: next
					}
				})
			}, key)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "Remark",
				value: value.remark,
				onChange: (remark) => set("remark", remark)
			})
		]
	});
}
function Manual() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "grid gap-5 rounded-lg border border-line bg-card px-4 py-5 sm:px-6",
		children: [MANUAL.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold text-ink",
					children: section.title
				}),
				section.body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: section.body
				}) : null,
				section.steps ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid list-decimal gap-2 pl-5 text-sm leading-relaxed text-ink",
					children: section.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, step))
				}) : null
			]
		}, section.title)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Powered by Technical@century.com.sg · 13 Dec 2026"
		})]
	});
}
/** IEEE CRC-32 (poly 0xEDB88320), same bytes as zlib.crc32. */
var CRC_TABLE = (() => {
	const table = /* @__PURE__ */ new Uint32Array(256);
	for (let n = 0; n < 256; n++) {
		let c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
		table[n] = c >>> 0;
	}
	return table;
})();
function crc32(value) {
	const bytes = new TextEncoder().encode(value);
	let crc = 4294967295;
	for (let i = 0; i < bytes.length; i++) crc = CRC_TABLE[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
	return ((crc ^ 4294967295) >>> 0).toString(16).toUpperCase().padStart(8, "0");
}
/** Trim each line, drop blanks, join with LF so rewritten mail line-endings still match. */
function normalizeForCrc(text) {
	return text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0).join("\n");
}
function val(value) {
	const trimmed = value.trim();
	return trimmed === "" ? "0" : trimmed;
}
function dt(value) {
	return `${value.date} ${value.time}`;
}
function pairLines(fuels, keys, second) {
	return keys.map((key) => {
		const pair = fuels[key] ?? {
			rob: "",
			second: ""
		};
		return `${FUEL_LABELS[key]} (ROB / ${second}): ${val(pair.rob)} /${val(pair.second)}`;
	}).join("\n");
}
function robLines(robs) {
	return CON_KEYS.map((key) => `${FUEL_LABELS[key]} (ROB): ${val(robs[key])}`).join("\n");
}
function cargoBlock(raw) {
	return val(raw).split("\n").map((line) => line.trim()).join("\n");
}
function finish(lines) {
	const body = lines.split("\n").map((line) => line.replace(/\s+$/, "")).join("\n");
	const crc = crc32(normalizeForCrc(body));
	return {
		crc,
		text: `${body}\n\n${SIGNATURE}\nCRC32: ${crc}`
	};
}
function validate(draft) {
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
function assemble(draft) {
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
			`REMARK: ${val(m.remark)}`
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
			pairLines(m.fuels, LIFTED_KEYS, "lifted"),
			`SHORE FIGURE: ${val(m.shore)}`,
			`SHIP FIGURE: ${val(m.ship)}`,
			`BOL: ${val(m.bol)}`,
			`REMARK: ${val(m.remark)}`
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
			`REMARK: ${val(m.remark)}`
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
			`REMARK: ${val(m.remark)}`
		].join("\n");
	}
	return {
		subject,
		...finish(lines)
	};
}
function buildReport(draft) {
	const error = validate(draft);
	if (draft.tab === "MANUAL") return {
		subject: "",
		text: "",
		crc: "",
		error
	};
	return {
		...assemble(draft),
		error
	};
}
function Desk() {
	const [draft, setDraft] = (0, import_react.useState)(createDraft);
	const [status, setStatus] = (0, import_react.useState)(null);
	const built = (0, import_react.useMemo)(() => buildReport(draft), [draft]);
	(0, import_react.useEffect)(() => {
		setDraft((current) => stampDates(current));
	}, []);
	function onTab(tab) {
		setDraft((current) => withTab(current, tab));
	}
	async function deliver(openMail) {
		const report = buildReport(draft);
		if (report.error) {
			setStatus({
				tone: "error",
				text: report.error
			});
			return;
		}
		const copied = await copyText(report.text);
		if (openMail) openDraft(draft.cc, report);
		setStatus({
			tone: copied ? "ok" : "error",
			text: deliveryMessage(openMail, copied)
		});
	}
	const mailReady = draft.tab !== "MANUAL";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 pt-6 pb-40 lg:pt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-end justify-between gap-4 border-b border-line pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-xs font-semibold tracking-widest text-sea",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Anchor, {
								className: "size-4",
								"aria-hidden": "true"
							}), "CENTURY"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 text-xl font-semibold tracking-tight text-ink sm:text-2xl",
							children: "Vessel Report Assistant"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: "Noon, SOP, in-port, and end-of-passage messages."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "shrink-0 text-sm text-muted",
						children: ["Ver ", APP_VERSION]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-4 rounded-lg border border-sea/25 bg-wash px-4 py-4 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-sea",
								children: "VESSEL (CODE)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "control",
								list: "vessel-codes",
								placeholder: "Select or type",
								autoComplete: "off",
								value: draft.vessel,
								onChange: (event) => setDraft((current) => ({
									...current,
									vessel: event.target.value
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
								id: "vessel-codes",
								children: VESSELS.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: code }, code))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold text-sea",
							children: "MMM (TYPE)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "control",
							value: draft.mmm,
							onChange: (event) => setDraft((current) => ({
								...current,
								mmm: event.target.value
							}))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "tablist mt-5",
					role: "tablist",
					"aria-label": "Report type",
					children: TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": draft.tab === tab.id,
						className: draft.tab === tab.id ? "tab-btn tab-btn-active" : "tab-btn",
						onClick: () => onTab(tab.id),
						children: tab.label
					}, tab.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5",
					children: draft.tab === "MANUAL" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Manual, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid items-start gap-6 lg:grid-cols-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportForm, {
								draft,
								onDraft: setDraft
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "justify-self-start text-sm font-medium text-muted hover:text-ink",
								onClick: () => setDraft((current) => resetTab(current)),
								children: "Reset this report"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Preview, {
								report: built,
								cc: draft.cc
							})
						})]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-3",
				children: [status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: status.tone === "error" ? "mb-2 text-sm font-medium text-signal" : "mb-2 text-sm font-medium text-sea",
					role: status.tone === "error" ? "alert" : "status",
					children: status.text
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-w-0 flex-1 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 text-sm font-medium text-ink",
							children: "CC email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "control",
							type: "email",
							inputMode: "email",
							placeholder: "Optional",
							value: draft.cc,
							onChange: (event) => setDraft((current) => ({
								...current,
								cc: event.target.value
							}))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2 sm:flex sm:shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-secondary",
							disabled: !mailReady,
							onClick: () => void deliver(false),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Copy"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "btn btn-primary",
							disabled: !mailReady,
							onClick: () => void deliver(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								className: "size-4",
								"aria-hidden": "true"
							}), "Draft email"]
						})]
					})]
				})]
			})
		})]
	});
}
function ReportForm({ draft, onDraft }) {
	if (draft.tab === "M09") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(M09Form, {
		value: draft.m09,
		onChange: (m09) => onDraft({
			...draft,
			m09
		})
	});
	if (draft.tab === "M07") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(M07Form, {
		value: draft.m07,
		onChange: (m07) => onDraft({
			...draft,
			m07
		})
	});
	if (draft.tab === "M05") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(M05Form, {
		value: draft.m05,
		onChange: (m05) => onDraft({
			...draft,
			m05
		})
	});
	if (draft.tab === "M03") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(M03Form, {
		value: draft.m03,
		onChange: (m03) => onDraft({
			...draft,
			m03
		})
	});
	return null;
}
function Preview({ report, cc }) {
	const ccText = cc.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "preview-pane bg-ink p-4 text-paper lg:p-5",
		"aria-label": "Exact report message",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-paper/60",
				children: "SUBJECT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-mono text-sm break-words",
				children: report.subject
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs font-semibold tracking-widest text-paper/60",
				children: "TO"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 font-mono text-sm break-words",
				children: [RECIPIENT, ccText ? ` · CC ${ccText}` : ""]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-4 border-t border-paper/15" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				id: "report-text",
				className: "font-mono text-sm leading-relaxed whitespace-pre-wrap break-words",
				children: report.text
			})
		]
	});
}
async function copyText(text) {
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
function openDraft(cc, report) {
	const copy = cc.trim();
	const href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(report.subject)}&body=${encodeURIComponent(report.text)}${copy ? `&cc=${encodeURIComponent(copy)}` : ""}`;
	window.location.href = href;
}
function deliveryMessage(openMail, copied) {
	if (openMail && copied) return "Copied. Your email app should open with the draft.";
	if (openMail) return "Email draft opened. Copy failed — the message is selected in the preview.";
	if (copied) return "Copied.";
	return "Couldn't copy. The message is selected in the preview.";
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {});
}
//#endregion
export { Home as component };
