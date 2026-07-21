export default function Icon({ name = "arrow" }) {
  if (name === "arrow") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 10h11M11 5l5 5-5 5" />
      </svg>
    );
  }

  if (name === "bookmark") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M5.5 3.5h9v13l-4.5-3-4.5 3v-13Z" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="m5 10 3.2 3.2L15.5 6" />
      </svg>
    );
  }

  if (name === "compass") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m15.3 8.7-1.9 4.7-4.7 1.9 1.9-4.7 4.7-1.9Z" />
      </svg>
    );
  }

  if (name === "close") {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="m5 5 10 10M15 5 5 15" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 6h14M3 10h14M3 14h14" />
    </svg>
  );
}
