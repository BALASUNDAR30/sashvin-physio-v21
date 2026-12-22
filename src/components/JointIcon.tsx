export type JointKind = "arm" | "spine" | "hip" | "wave" | "knee";

export const JOINT_FOR_SERVICE: Record<string, JointKind> = {
  "advanced-physiotherapy-rehabilitation": "arm",
  "chiropractic-care": "spine",
  osteopathy: "hip",
  "fdm-therapy": "wave",
  "sports-rehabilitation": "knee",
};

/** Small animated joint illustration; animates when its parent card is hovered or focused. */
export function JointIcon({ kind }: { kind: JointKind }) {
  return (
    <span className={`joint-icon ji-${kind}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" stroke="#902B46" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {kind === "arm" && (
          <g transform="translate(0 6)">
            <g className="ji-move">
              <line x1="12" y1="14" x2="30" y2="14" />
              <line x1="30" y1="14" x2="38" y2="28" />
              <circle cx="30" cy="14" r="2.4" fill="#C7A56D" stroke="none" />
            </g>
          </g>
        )}
        {kind === "spine" &&
          [0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} className="ji-v" style={{ animationDelay: `${i * 0.12}s` }} x="17" y={6 + i * 7} width="14" height="5" rx="2.5" />
          ))}
        {kind === "hip" && (
          <>
            <path d="M12 12 Q24 6 36 12" />
            <g className="ji-move">
              <line x1="24" y1="12" x2="24" y2="42" />
              <circle cx="24" cy="12" r="2.4" fill="#C7A56D" stroke="none" />
            </g>
          </>
        )}
        {kind === "knee" && (
          <>
            <line x1="18" y1="6" x2="24" y2="25" />
            <g className="ji-move">
              <line x1="24" y1="25" x2="24" y2="43" />
            </g>
            <circle cx="24" cy="25" r="2.4" fill="#C7A56D" stroke="none" />
          </>
        )}
        {kind === "wave" && (
          <>
            <path className="ji-w" d="M4 14 Q12 6 20 14 T36 14 T52 14" />
            <path className="ji-w" style={{ animationDelay: "-0.5s" }} d="M4 24 Q12 16 20 24 T36 24 T52 24" />
            <path className="ji-w" style={{ animationDelay: "-1s" }} d="M4 34 Q12 26 20 34 T36 34 T52 34" />
          </>
        )}
      </svg>
    </span>
  );
}
