/** Decorative giant wordmark. Hidden from assistive technology; clipped so it sinks off the bottom edge. */
export function Wordmark() {
  return (
    <div aria-hidden className="pointer-events-none relative mt-16 h-[clamp(2.4rem,7vw,7.5rem)] overflow-hidden text-center lg:mt-24">
      <span className="wordmark absolute inset-x-0 top-0 block">STARTILO</span>
    </div>
  );
}
