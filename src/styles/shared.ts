import { css } from "lit";

/*
 * The organized frame: base typography plus the few pieces every page shares (links, buttons, chips, labels,
 * panels, sections). Every component lists this first in its `static styles`; the values live in src/index.css.
 */
export const shared = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  /* ── Type roles ── */
  h1,
  h2,
  h3 {
    margin: 0 0 var(--space-2);
    font-family: var(--font-headline);
    font-weight: var(--headline-weight);
    font-variation-settings: var(--headline-axes);
    line-height: var(--leading-heading);
    color: var(--paper);
    text-wrap: balance;
  }

  h1 {
    font-size: var(--text-h1);
    line-height: var(--leading-h1);
  }

  h2 {
    font-size: var(--text-h2);
  }

  h3 {
    margin-bottom: var(--space-1);
    font-size: var(--text-h3);
  }

  h4 {
    margin: 0 0 var(--space-1);
    font-size: var(--text-body);
    font-weight: 600;
    color: var(--paper);
  }

  p {
    max-width: var(--measure);
    margin: 0 0 var(--space-2);
  }

  p:last-child {
    margin-bottom: 0;
  }

  strong {
    font-weight: 600;
    color: var(--paper);
  }

  .perex {
    font-family: var(--font-perex);
    font-size: var(--text-perex);
    line-height: var(--leading-perex);
    color: var(--perex);
  }

  .label,
  figcaption {
    margin: 0;
    font-family: var(--font-accent);
    font-size: var(--text-accent);
    font-weight: var(--accent-weight);
    font-variation-settings: normal;
    line-height: var(--leading-accent);
    color: var(--text);
  }

  /* Truly secondary: dates, captions, counts */
  .quiet,
  figcaption {
    color: var(--muted);
  }

  /* Several labels on one line, kept apart by space rather than dots */
  .label-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.15rem var(--space-2);
  }

  /* ── Page and sections ── */
  .page {
    max-width: var(--page-width);
    margin: 0 auto;
    padding: var(--space-4) var(--page-pad) var(--space-section);
  }

  .section {
    margin-top: var(--space-section);
  }

  .section > .label:first-child {
    color: var(--accent);
    margin-bottom: var(--space-1);
  }

  .prose {
    max-width: var(--measure);
  }

  .prose ul,
  .prose ol {
    margin: 0 0 var(--space-2);
    padding-left: 1.4em;
  }

  .prose li {
    margin-bottom: var(--space-1);
  }

  img {
    max-width: 100%;
  }

  /* ── Links: the accent, with a line under them ── */
  a,
  .link {
    padding: 0 0 1px;
    border: 0;
    border-radius: 0;
    color: var(--accent);
    font: inherit;
    text-align: inherit;
    text-decoration: none;
    cursor: pointer;
    background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1px no-repeat;
    transition: background-size 0.2s ease;
  }

  a:hover,
  .link:hover {
    background-size: 100% 3px;
  }

  /* The hand-drawn rainbow line (src/utils/underline.ts): fills its box, keeps its pen width however far it stretches */
  .underline {
    display: block;
    width: 100%;
    height: 0.9rem;
    padding: 0 2px;
    overflow: visible;
    fill: none;
    stroke-width: 4;
    stroke-linecap: round;
  }

  .underline path {
    vector-effect: non-scaling-stroke;
  }

  /* A link that covers a whole card, or a logo: no line of its own */
  a.plain {
    padding: 0;
    color: inherit;
    background: none;
  }

  a:focus-visible,
  button:focus-visible,
  summary:focus-visible,
  [role="button"]:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  a:focus-visible {
    border-radius: 3px;
  }

  /*
   * ── Buttons ── One size, two kinds:
   *   .btn          secondary, the default: an outline
   *   .btn.primary  filled; at most one main action per page or section
   * The corner radius is set here, once (--radius-button in src/index.css).
   */
  button,
  a.btn,
  a.btn:focus-visible {
    border-radius: var(--radius-button);
  }

  button {
    font: inherit;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-1);
    min-height: 2.75rem;
    padding: 0.4rem 1.15rem;
    border: 1.5px solid color-mix(in srgb, var(--paper) 35%, transparent);
    color: var(--paper);
    font: 400 var(--text-body) / 1.2 var(--font-body);
    text-align: center;
    text-decoration: none;
    cursor: pointer;
    background: none;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }

  .btn:hover {
    color: var(--accent);
    border-color: var(--accent);
  }

  .btn.primary {
    border: 0;
    color: #111;
    font-weight: 700;
    background: var(--accent);
  }

  .btn.primary:hover {
    background: color-mix(in srgb, var(--accent) 80%, white);
    transform: translateY(-1px);
  }

  .btn svg {
    flex-shrink: 0;
    width: 1.15rem;
    height: 1.15rem;
  }

  .btn-row,
  .chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-1);
  }

  /* ── Chips (tags and filters) ── */
  .chip {
    display: inline-flex;
    align-items: center;
    padding: 0.2rem 0.7rem;
    border: 1px solid var(--border-strong);
    color: var(--text);
    font: var(--accent-weight) var(--text-accent) / var(--leading-accent) var(--font-accent);
    background: none;
  }

  span.chip {
    border-radius: var(--radius);
  }

  button.chip {
    min-height: 2rem;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  button.chip:hover {
    color: var(--paper);
    border-color: var(--accent);
  }

  button.chip[aria-pressed="true"],
  .chip.current {
    color: var(--accent);
    border-color: var(--accent);
  }

  /* A chip that stands for a category keeps that category's colour, set through --c. Lightened so it stays readable. */
  .chip.category {
    color: color-mix(in srgb, var(--c) 80%, white);
    border-color: color-mix(in srgb, var(--c) 60%, transparent);
    background: color-mix(in srgb, var(--c) 8%, transparent);
  }

  /* ── Boxes: only around things that are clicked as a whole. Text and images stand on their own. ── */
  .panel {
    padding: var(--space-3);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--surface);
  }

  /* Quotes and key points: a coloured line on the left, no box */
  .callout {
    max-width: var(--measure);
    margin: var(--space-3) 0;
    padding: 0.15rem 0 0.15rem var(--space-3);
    border-left: 3px solid var(--c, var(--accent));
  }

  /* Facts, numbers and short texts side by side */
  .cells {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
    gap: var(--space-3) var(--space-4);
    margin: var(--space-3) 0;
  }

  .frame {
    overflow: hidden;
    border-radius: var(--radius);
  }

  .frame img {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition: none !important;
    }
  }
`;
