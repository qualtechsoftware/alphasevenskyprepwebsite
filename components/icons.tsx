import type { SVGProps } from "react";

export function IconPlane(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden {...props}>
      <path d="M10.5 19.5 3 12l7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="m3 12 18-3-6 6-1.5 7.5L12 15l-9-3Z"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconSimulator(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden {...props}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" strokeLinecap="round" />
      <path d="M7 9h2M11 9h2M15 9h2" strokeLinecap="round" />
    </svg>
  );
}

export function IconGradCap(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden {...props}>
      <path d="M4.5 9.5 12 5l7.5 4.5L12 14 4.5 9.5Z" strokeLinejoin="round" />
      <path d="M9 11v4.5a3 3 0 0 0 6 0V11" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden {...props}>
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden {...props}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Commercial / flight-line: runway + aircraft silhouette */
export function IconRunwayTraining(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden {...props}>
      <path d="M2 17.5h20" strokeLinecap="round" />
      <path d="M10 17.5V16M14 17.5V16" strokeLinecap="round" opacity="0.55" />
      <path
        d="M5 13.5 8 12l9-3.5 3-1 2.5 1.2L21.5 13 18 14l-9 3-3 1.2-1-2.2.5-1.8Z"
        strokeLinejoin="round"
      />
      <path d="M8 12h3M17 10.5l1.5 1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Full-flight simulator: bezel + attitude horizon */
export function IconSimulatorPfd(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden {...props}>
      <rect x="4" y="3" width="16" height="14" rx="2" />
      <path d="M4 10h16" strokeLinecap="round" />
      <path d="M12 10 9 7M12 10l3-3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="1.35" fill="currentColor" stroke="none" />
      <path d="M9 17h6M12 14v3" strokeLinecap="round" />
    </svg>
  );
}

/** Ground school: charts + cap */
export function IconGroundBriefing(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden {...props}>
      <path d="M7 5h10v11H7z" strokeLinejoin="round" />
      <path d="M7 8h10M9 11h4" strokeLinecap="round" opacity="0.65" />
      <path d="M4.5 9.5 12 5l7.5 4.5" strokeLinejoin="round" />
      <path d="M9 11v3.5a3 3 0 0 0 3 1.5" strokeLinecap="round" />
    </svg>
  );
}
