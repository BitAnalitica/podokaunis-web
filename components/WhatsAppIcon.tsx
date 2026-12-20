export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.04 3C9.4 3 4 8.38 4 15c0 2.26.64 4.46 1.84 6.36L4 29l7.8-1.8A12.04 12.04 0 0 0 16.04 27C22.68 27 28 21.62 28 15S22.68 3 16.04 3Zm0 21.9c-1.8 0-3.56-.5-5.1-1.42l-.36-.22-4.63 1.07 1.1-4.5-.24-.38A9.84 9.84 0 0 1 6.2 15c0-5.42 4.4-9.82 9.84-9.82 5.42 0 9.82 4.4 9.82 9.82 0 5.4-4.4 9.9-9.82 9.9Zm5.4-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

type P = { className?: string };
const base = { viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function LogoMark({ className = "h-9 w-9" }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="#175952" />
      <path d="M32 14c8 0 13 6 13 14 0 6-3 10-5 15-1.5 4-3.5 7-8 7s-6.5-3-8-7c-2-5-5-9-5-15 0-8 5-14 13-14Z" fill="none" stroke="#F5F8F7" strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M32 22c-2 4-2 9 0 14" fill="none" stroke="#C7B299" strokeWidth="3" strokeLinecap="round" />
      <circle cx="27" cy="24" r="1.8" fill="#C7B299" />
      <circle cx="37" cy="24" r="1.8" fill="#C7B299" />
    </svg>
  );
}

export function CareIcon({ name, className = "h-7 w-7" }: P & { name: "foot" | "leaf" | "chat" | "calendar" | "heart" }) {
  switch (name) {
    case "foot":
      return (
        <svg {...base} className={className}>
          <path d="M16 5c4.5 0 7.5 3.6 7.5 8.4 0 3.6-1.8 6-3 9-.9 2.4-2 4.1-4.5 4.1s-3.6-1.7-4.5-4.1c-1.2-3-3-5.4-3-9C8.5 8.6 11.5 5 16 5Z" />
          <path d="M16 12v6" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...base} className={className}>
          <path d="M26 6C14 6 6 12 6 22c0 2 .4 3.6 1 5 8 0 19-5 19-21Z" />
          <path d="M6 27c4-7 9-11 15-14" />
        </svg>
      );
    case "chat":
      return (
        <svg {...base} className={className}>
          <path d="M6 8h20v13H14l-6 5v-5H6V8Z" />
          <path d="M11 13h10M11 17h6" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...base} className={className}>
          <rect x="5" y="7" width="22" height="20" rx="3" />
          <path d="M5 13h22M11 4v6M21 4v6" />
          <path d="m12 20 3 3 5-6" />
        </svg>
      );
    case "heart":
      return (
        <svg {...base} className={className}>
          <path d="M16 27S5 20.5 5 12.8A6 6 0 0 1 16 9.5a6 6 0 0 1 11 3.3C27 20.5 16 27 16 27Z" />
        </svg>
      );
  }
}

export function ClockIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="16" cy="16" r="12" />
      <path d="M16 9v7l5 3" />
    </svg>
  );
}

export function PinIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M16 29s9-8.2 9-15a9 9 0 0 0-18 0c0 6.8 9 15 9 15Z" />
      <circle cx="16" cy="14" r="3.2" />
    </svg>
  );
}

export function PhoneIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M8 4h5l2 6-3 2a14 14 0 0 0 8 8l2-3 6 2v5a3 3 0 0 1-3 3A21 21 0 0 1 5 7a3 3 0 0 1 3-3Z" />
    </svg>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg {...base} strokeWidth={2.4} className={className}>
      <path d="M6 16h20M19 9l7 7-7 7" />
    </svg>
  );
}

export function PlusIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg {...base} strokeWidth={2.2} className={className}>
      <path d="M16 6v20M6 16h20" />
    </svg>
  );
}
