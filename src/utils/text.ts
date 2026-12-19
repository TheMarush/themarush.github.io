import { html } from "lit";

/** Splits a text after its first sentence (or first `count` sentences): the lead, and everything after it. */
export function splitLead(text: string, count = 1): [lead: string, rest: string] {
  const match = text.trim().match(new RegExp(`^((?:.*?[.!?]+\\s+){${count}})(.+)$`, "s"));
  return match ? [match[1].trim(), match[2]] : [text.trim(), ""];
}

/** "Interview 1 · Two words" becomes separate pieces, spaced apart by .label-row instead of dots. */
export const labelParts = (text: string) => text.split(" · ").map((part) => html`<span>${part}</span>`);
