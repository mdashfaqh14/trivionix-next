type RollTextProps = {
  text: string;
  /** Base roll class. Pricing/portfolio use their own scoped copies of the same effect. */
  rollClass?: "nav-link-anim" | "pricing-nav-link-anim" | "portfolio-btn-text-anim";
  className?: string;
};

/** Label that slides up on hover while an ::after clone (from data-text) slides in from below. */
export default function RollText({ text, rollClass = "nav-link-anim", className = "" }: RollTextProps) {
  return (
    <span className={`${className} ${rollClass}`.trim()} data-text={text}>
      <span>{text}</span>
    </span>
  );
}
