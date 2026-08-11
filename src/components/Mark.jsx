export default function Mark({ size = 96, className = '' }) {
  // Marca abstrata e neutra (sem relação com qualquer mascote de terceiros).
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="4" />
      <path
        d="M27 38l9 26 12-19 12 19 9-26"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
