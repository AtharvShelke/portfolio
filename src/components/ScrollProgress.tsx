import { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "../lib/gsapSetup";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const { ScrollTrigger } = ensureGsapRegistered();
    const update = ({ progress }: { progress: number }) => {
      bar.style.transform = `scaleX(${progress})`;
    };
    const progress = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: update,
      onRefresh: update,
    });
    return () => progress.kill();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[110] pointer-events-none bg-white/[0.04]"
    >
      <div
        ref={barRef}
        className="h-full bg-accent origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
