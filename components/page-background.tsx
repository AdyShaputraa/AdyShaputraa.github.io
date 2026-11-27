export function PageBackground() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
      />
      <div
        aria-hidden="true"
        className="texture-noise pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
      />
    </>
  );
}
