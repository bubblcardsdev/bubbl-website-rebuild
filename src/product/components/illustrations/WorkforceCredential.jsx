import { Logo } from "../ui/Logo";
import { CLEAN_RECORD_ROWS } from "../../lib/constants";

/** The single verified, payroll-ready record the fragmented problem cards resolve into. */
export function WorkforceCredential() {
  return (
    <article className="pp-clean-record">
      <div className="pp-clean-record-head">
        <Logo variant="mark" compact />
        <span>PAYROLL READY</span>
      </div>
      <strong>One trusted record</strong>
      {CLEAN_RECORD_ROWS.map((row) => (
        <div className="pp-record-value" key={row.label}>
          <span>{row.label}</span>
          <b>{row.value}</b>
        </div>
      ))}
    </article>
  );
}
