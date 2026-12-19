export default function Mascot({ direction = "right", className }) {
  const flip = direction === "left" ? "matrix(-1 0 0 1 55 0)" : undefined;

  return (
    <svg
      className={className}
      viewBox="0 5.5 55 57.5"
      aria-hidden="true"
      focusable="false"
    >
      <g transform={flip}>
        <path
          d="M32 23c-7 0-9-5-5-8 3-2 7-2 10 0 4 3 2 8-5 8z"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M32 15c0-4-2-7-6-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M11 24h42l-4 32a6 6 0 0 1-6 5H21a6 6 0 0 1-6-5z"
          fill="#FFF8E7"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 29h40.8l-.6 5.5H12.3z"
          style={{ fill: "var(--color-band)" }}
        />
        <circle cx="32" cy="31.7" r="2.2" fill="#F2A900" />
        <path
          d="M12 30.2L2.6 24.6M12 33.3L2.6 38.9"
          stroke="currentColor"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <path
          d="M27.2 38.2c2.5 0 4.2 2 4.1 4.6-.1 2.6-1.9 4.5-4.2 4.4-2.4-.1-4.1-2.1-4-4.6.1-2.5 1.8-4.4 4.1-4.4z"
          fill="#2A2A2A"
        />
        <path
          d="M41.2 38c2.4 0 4.1 2 4.1 4.6 0 2.7-1.8 4.6-4.1 4.6-2.4 0-4.1-2-4.1-4.6 0-2.6 1.8-4.6 4.1-4.6z"
          fill="#2A2A2A"
        />
        <ellipse cx="28.5" cy="41" rx="1.5" ry="1.8" fill="#FFFFFF" />
        <ellipse cx="42.5" cy="40.8" rx="1.5" ry="1.8" fill="#FFFFFF" />
        <ellipse cx="18.5" cy="50.5" rx="2.8" ry="1.6" fill="#EEBBCB" />
        <ellipse cx="45.5" cy="50.5" rx="2.8" ry="1.6" fill="#EEBBCB" />
        <path
          d="M31.3 51.4q2 1.3 4.6-.4"
          fill="none"
          stroke="#2A2A2A"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
