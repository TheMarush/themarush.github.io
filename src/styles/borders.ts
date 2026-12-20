import { css } from "lit";

/* Pastel card borders, shared by the testimonials and the semester cards. List after `shared`, so they win over .panel. */
export const colorBorders = css`
  .color-border {
    border-width: 0.125rem;
    border-style: solid;
  }

  .color-border-red {
    border-color: #fbadad;
  }

  .color-border-blue {
    border-color: #c3ddfd;
  }

  .color-border-yellow {
    border-color: #fef3b5;
  }

  .color-border-purple {
    border-color: #d8b4fe;
  }

  .color-border-green {
    border-color: #b7e4c7;
  }

  .color-border-orange {
    border-color: #fcd5b5;
  }
`;
