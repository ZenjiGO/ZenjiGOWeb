export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M5 6.5h22v5.2l-12.4 8.8H27V25.5H5v-5.2l12.4-8.8H5V6.5z"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="brand">
      <Mark />
      ZenjiGO
    </span>
  );
}
