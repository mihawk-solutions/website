/** A check mark that draws itself (CSS stroke animation; static under reduced motion). Decorative. */
export function StatusCheck() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="mt-px size-4 shrink-0"
    >
      <path d="M20 6 9 17l-5-5" pathLength={1} className="draw-stroke [--draw-duration:0.5s] [--i:1]" />
    </svg>
  );
}
