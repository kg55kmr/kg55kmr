export function Snowdrop({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 60 100"
      aria-hidden="true"
      className={`w-9 shrink-0 sm:w-18 ${flip ? "-scale-x-100" : ""}`}
    >
      <path
        d="M18 100C18 60 16 20 34 14Q44 12 42 28"
        fill="none"
        stroke="#4f7d4a"
        strokeWidth="3"
      />
      <path d="M17 100C4 80 3 60 6 48C14 62 18 78 17 100" fill="#4f7d4a" />
      <path
        d="M42 26C30 32 26 48 30 56C36 52 40 46 42 38C44 46 48 52 56 54C58 44 52 30 42 26Z"
        fill="#fff"
        stroke="#103d6b"
        strokeWidth="1.5"
      />
    </svg>
  );
}
