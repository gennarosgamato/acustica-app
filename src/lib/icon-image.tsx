import { ImageResponse } from "next/og";

// Icona "A · Onda smorzata" generata da codice (niente PNG binari nel repo):
// fondo salvia scuro a tutto campo (iOS arrotonda da solo), A crema serif
// (tracciato vettoriale, nessuna dipendenza da font), due onde salvia.
// Stesso disegno di src/app/icon.svg, spazio di disegno 44x44.
const A_PATH =
  "M16.412 20V19.205H16.592Q16.997 19.205 17.275 18.995Q17.552 18.785 17.793 18.11L21.047 9.29H23.102L26.237 18.125Q26.462 18.755 26.74 18.98Q27.017 19.205 27.377 19.205H27.648V20H22.697V19.205H23.282Q23.508 19.205 23.718 19.07Q23.927 18.935 23.927 18.62Q23.927 18.44 23.883 18.267Q23.837 18.095 23.792 17.975L23.267 16.475H19.622L19.188 17.765Q19.127 17.945 19.067 18.193Q19.008 18.44 19.008 18.62Q19.008 18.905 19.218 19.055Q19.427 19.205 19.682 19.205H20.312V20ZM19.938 15.56H22.967L22.172 13.1Q22.023 12.59 21.835 11.96Q21.648 11.33 21.527 10.805Q21.392 11.285 21.197 11.893Q21.002 12.5 20.822 13.025Z";

export function renderIcon(size: number, contentScale = 1) {
  const t = `translate(22 22) scale(${contentScale}) translate(-22 -22)`;
  return new ImageResponse(
    (
      <svg width={size} height={size} viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
        <rect width="44" height="44" fill="#2f4029" />
        <g transform={t}>
          <path d={A_PATH} fill="#f3efe7" />
          <path
            d="M8 28 Q13 24 18 28 T28 28 T38 28"
            fill="none"
            stroke="#c6d4ba"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M11 33 Q15 30.5 19 33 T27 33 T35 33"
            fill="none"
            stroke="#a3b892"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </svg>
    ),
    { width: size, height: size },
  );
}
