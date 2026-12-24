export const NAV_LINKS = [
  {
    label: "Product",
    href: "#product",
  },
  {
    label: "Workflow",
    href: "#workflow",
  },
  {
    label: "Solutions",
    href: "/solutions",
  },
  {
    label: "ROI",
    href: "#proof",
  },
];
export const CONTACT_EMAIL = "hello@bubbl.work";
export const HERO_STEPS = ["Tap", "Verify", "Sync", "Reconcile"];
export const PROBLEMS = [
  {
    title: "Manual reconciliation",
    text: "Between 8 and 30 hours are lost rebuilding records by hand.",
  },
  {
    title: "Proxy attendance",
    text: "Unverified punches quietly become payroll leakage.",
  },
  {
    title: "Exit lag",
    text: "Access and payroll remain live after the employee leaves.",
  },
  {
    title: "System drift",
    text: "Attendance and HRMS records fall out of sync.",
  },
];
export const CLEAN_RECORD_ROWS = [
  {
    label: "Employee verified",
    value: "Matched",
  },
  {
    label: "Shift + site",
    value: "Confirmed",
  },
  {
    label: "Payroll export",
    value: "Ready",
  },
];
export const WORKFLOW = [
  {
    title: "Issue",
    points: [
      "Secure credential issued to each person on site",
      "Created from your existing employee list",
      "Site, shift and access rules set at issue",
    ],
  },
  {
    title: "Bind",
    points: [
      "One credential linked to one person’s record",
      "No fingerprints or face data ever stored",
      "Each credential works for one person only",
    ],
  },
  {
    title: "Tap",
    points: [
      "Employees tap the reader already on site",
      "Works at attendance points, doors and gates",
      "Every tap stamped with site, shift and time",
    ],
  },
  {
    title: "Verify",
    points: [
      "Rules check identity, site, time and shift",
      "Duplicate taps and taps outside the shift are flagged",
      "Exceptions reviewed before they reach payroll",
    ],
  },
  {
    title: "Reconcile",
    points: [
      "Clean taps matched to attendance and HRMS",
      "Records ready for payroll, no manual rebuilding",
      "Mismatches surfaced before the pay run",
    ],
  },
  {
    title: "Revoke",
    points: [
      "Access closes everywhere when employment ends",
      "Doors and payroll stop together, no exit lag",
      "Every change recorded in the audit log",
    ],
  },
];
export const SYSTEMS_LEFT = [
  "Access readers",
  "Attendance tools",
  "Site infrastructure",
];
export const SYSTEMS_RIGHT = ["ZOHO", "keka", "greytHR", "Darwinbox", "SAP"];

/** Spoke endpoints for the integration network (hub at 320,300). */
export const NETWORK_SPOKES = [
  "M150 130L320 300",
  "M150 270L320 300",
  "M150 410L320 300",
  "M490 105L320 300",
  "M490 200L320 300",
  "M490 295L320 300",
  "M490 390L320 300",
  "M490 485L320 300",
];
export const STAKEHOLDERS = [
  {
    title: "HR",
    text: "Stop reconciling attendance by hand and reduce payroll disputes.",
  },
  {
    title: "Admin",
    text: "Use one credential across existing readers, doors and sites.",
  },
  {
    title: "IT",
    text: "Stores no biometrics, works with SSO, logs every action and is easy for security teams to review.",
  },
  {
    title: "Finance",
    text: "Reduce leakage, prove ROI and protect payroll integrity.",
  },
];
export const INDUSTRIES = [
  {
    name: "Manufacturing",
    video: `${import.meta.env.BASE_URL}product/videos/industry-manufacturing.mp4`,
  },
  {
    name: "Logistics",
    video: `${import.meta.env.BASE_URL}product/videos/industry-logistics.mp4`,
  },
  {
    name: "Healthcare",
    video: `${import.meta.env.BASE_URL}product/videos/industry-healthcare.mp4`,
  },
  {
    name: "Staffing / facilities",
    video: `${import.meta.env.BASE_URL}product/videos/industry-staffing.mp4`,
  },
];
export const METRICS = [
  {
    value: "8–30",
    unit: "hrs / month",
    caption: "reconciliation reported",
  },
  {
    value: "₹38L",
    unit: "per year",
    caption: "modelled leakage for 500 people",
  },
  {
    value: "₹200",
    unit: "PEPM",
    caption: "target list price",
  },
  {
    value: "<6",
    unit: "months",
    caption: "modelled payback",
  },
];
export const PILOT_STEPS = [
  {
    title: "Measure",
    text: "Baseline payroll leakage, disputes and reconciliation time.",
  },
  {
    title: "Prove",
    text: "Run Bubbl at one site with 200 to 500 employees.",
  },
  {
    title: "Decide",
    text: "Convert with evidence, or stop without being locked in.",
  },
];

/** Zero-padded 1-based index, e.g. 1 → "01". */
export const pad2 = (n) => String(n).padStart(2, "0");
