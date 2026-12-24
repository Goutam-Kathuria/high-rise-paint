const paths: Record<string, string> = {
  clock: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 2",
  list: "M8 4H5v18h14V4h-3M9 2h6v4H9zM8 11l1 1 2-2M13 11h3M8 16l1 1 2-2M13 16h3",
  phone:
    "M6 3H4Q2 3 3 8c2 7 6 11 13 13q5 1 5-1v-4l-5-2-2 2c-3-1.5-5-3.5-6-6l2-2-2-5z",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  check: "m5 12 4 4L19 6",
  plus: "M12 4v16M4 12h16",
  close: "M5 5l14 14M5 19 19 5",
  menu: "M2 6h20M2 12h20M2 18h20",
  down: "m6 9 6 6 6-6",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  roller: "M3 3h15v7H3zM18 6h3v7h-9v3m-1 0h2v6h-2z",
  house: "M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7M16 6V4h3v4",
  cafe: "M3 21h18M5 21V6l10-3v18M15 9h5v12M8 9h.5M11 8h.5M8 13h.5M11 12h.5M8 17h.5M11 16h.5M17 12h1M17 16h1",
  industrial: "M2 21V10l6-4v6l6-4v4l3-2 .5-7H21l1 18H2ZM6 16h2m3 0h2m3 0h2",
  bridge:
    "M1 16h22M5 5v16M19 5v16M5 7c4 8 10 8 14 0M1 12l4-5M19 7l4 5M9 12v4m6-4v4",
  mail: "M2 5h20v14H2zM2 5l10 8L22 5",
  whatsapp: "M3.4 16.7 2 22l5.5-1.5a10 10 0 1 0-4.1-3.8ZM9 7l-1.5.2q-1 0-.8 2c.7 3.5 4.1 6.7 7.7 7.4 1.4.2 2-.2 2.3-1.7l.1-.5-3.1-1.4-1.1 1.2Q9.8 13.1 9 10.6l1.1-1.1L9 7Z",
};
export function I({ n, z = 21 }: { n: string; z?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={z}
      height={z}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[n] || paths.roller} />
    </svg>
  );
}
export function Logo() {
  return (
    <a className="logo" href="/" aria-label="High Rise Painting Group home">
      <img src="/mark.svg" alt="" />
      <span>
        HIGH RISE<small>PAINTING GROUP</small>
      </span>
    </a>
  );
}
