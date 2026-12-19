import { html, svg } from "lit";

const LINE = "M3 10 C 40 3, 70 14, 110 8 S 180 2, 220 9 S 290 13, 317 6";

/** The hand-drawn rainbow line under headlines and the home page's social links. Styled by .underline in shared.ts. */
export const underline = () => html`
  <svg class="underline" viewBox="3 0 314 16" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="rainbow">
        ${[1, 2, 3, 4, 5].map((n, i) => svg`<stop offset=${i / 4} style="stop-color: var(--rainbow-${n})" />`)}
      </linearGradient>
    </defs>
    <path stroke="url(#rainbow)" d=${LINE} />
  </svg>
`;
