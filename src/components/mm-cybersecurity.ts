import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import {
  cybersecurityPlacements,
  cybersecurityRoadshowArticleUrl,
  cybersecurityRoadshowCities,
  cybersecurityRoadshowDetails,
} from "../data/cybersecurity.js";
import { shared } from "../styles/shared.js";
import { labelParts } from "../utils/text.js";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

@customElement("mm-cybersecurity")
export class MMCybersecurity extends LitElement {
  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .wide {
        margin: var(--space-3) 0;
      }

      .section > .wide:last-child {
        margin-bottom: 0;
      }

      /* PRESS CARD: the callout as a single link */
      a.press-card {
        display: block;
        padding: 0.15rem 0 0.15rem var(--space-3);
      }

      a.press-card:hover h3 {
        color: var(--accent);
      }

      /* PLACEMENTS */
      .placement {
        margin: var(--space-4) 0;
      }

      .placement-body {
        display: flex;
        gap: var(--space-3);
      }

      .placement-text {
        flex: 1;
        min-width: 0;
      }

      .placement .callout {
        margin-bottom: 0;
      }

      .placement-photo-link {
        flex: 0 0 38%;
      }

      .placement-photo {
        display: block;
        width: 100%;
        height: 100%;
        min-height: 280px;
        object-fit: cover;
        border-radius: var(--radius);
        transition: opacity 0.2s ease;
      }

      .placement-photo-link:hover .placement-photo {
        opacity: 0.82;
      }

      .contract-line {
        margin-top: var(--space-2);
      }

      .with-float {
        display: flow-root;
      }

      .float-right {
        float: right;
        width: 45%;
        margin: 0.3rem 0 var(--space-2) var(--space-3);
      }

      @media (max-width: 700px) {
        .placement-body {
          flex-direction: column;
        }

        .placement-photo-link {
          flex: none;
        }

        .float-right {
          float: none;
          width: 100%;
          margin: 0 0 var(--space-2);
        }
      }
    `,
  ];

  render() {
    return html`
      <div class="page">
        <!-- HERO -->
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "Cybersecurity" }]}
          meta="Google.org Cybersecurity Seminars"
          headline="Teaching security to people who need it most.">
          <p slot="lead" class="perex">
            I participated in <strong>Google.org's Cybersecurity Seminars programme</strong>, a global initiative
            supporting hands-on cybersecurity training at universities across Europe, the Middle East, and Africa.
          </p>
          <p>
            Masaryk University is one of roughly 20 institutions worldwide selected for this funding. The work is not
            about earning a certificate. It is about taking what you learn and actually doing something with it, in
            communities that do not have a dedicated IT team, or a security budget, or anyone to ask.
          </p>
          <div slot="photo" class="frame">
            <img src="https://i.imgur.com/ObESF8o.jpg" alt="Google.org Cybersecurity Seminars" loading="lazy" />
          </div>
        </mm-page-header>

        <!-- THE PROGRAMME -->
        <div class="section">
          <div class="label">The Programme</div>
          <h2>What Google.org is funding, and why</h2>
          <p>
            The Cybersecurity Seminars initiative is run by <strong>Virtual Routes</strong> (formerly the European
            Cyber Conflict Research Incubator), which selects and supports universities across EMEA to expand access
            to cybersecurity education. The goal is not just to train more security professionals. It is to get those
            students working with local organisations that are genuinely underserved: small NGOs, care facilities,
            public libraries. Places that face the same threats as large institutions but with a fraction of the
            resources to deal with them.
          </p>
          <p>
            At Masaryk University, the programme runs as <strong>Czech Cybersecurity Seminars (CSS)</strong>.
            Students go through intensive expert-led training, then design and deliver real workshops for real
            community partners. The placement has to be useful, and it has to be documented.
          </p>
          <div class="callout">
            <p>Students gain hands-on experience by supporting local community organisations through internship placements and applied training, not classroom simulations.</p>
          </div>
        </div>

        <!-- EXPERT TRAINING -->
        <div class="section">
          <div class="label">Expert Training</div>
          <h2>What I learned before I taught anyone anything</h2>
          <p>
            Before designing a single session, <strong>I went through substantial expert-led instruction: lectures
            and workshops from professionals</strong> at NÚKIB (Czech National Cyber and Information Security
            Agency), Masaryk University, and the private sector, including Martin Ukrop, Ivo Nutár, and Irena Adler
            Pavelková. Everything from threat modelling and phishing simulation to the psychology of social
            engineering and how to run incident response with a non-technical team.
          </p>
          <p>
            If I was going to walk into a care home or an NGO and talk to people about their digital safety, I
            needed to know what I was talking about. And I needed to be able to explain it without requiring a
            computer science degree to follow.
          </p>
        </div>

        <!-- COMMUNITY PLACEMENTS -->
        <div class="section">
          <div class="label">Community Placements</div>
          <h2>Where the work actually happened</h2>
          <p>
            The programme required one placement. I completed two. The first was through the programme. The second
            I chose and set up myself.
          </p>

          ${cybersecurityPlacements.map((placement) => html`
            <div class="placement">
              <h3>${placement.name}</h3>
              <div class="placement-body">
                <div class="placement-text">
                  ${placement.paragraphs.map((para) => html`<p>${unsafeHTML(para)}</p>`)}
                  <div class="callout">
                    <p>${placement.callout}</p>
                  </div>
                </div>
                ${placement.photo ? html`
                  <a
                    href=${placement.photo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="plain placement-photo-link"
                    aria-label=${placement.photo.ariaLabel}
                  >
                    <img
                      src=${placement.photo.src}
                      alt=${placement.photo.alt}
                      class="placement-photo"
                    />
                  </a>
                ` : ""}
              </div>
              <div class="contract-line label label-row quiet">${labelParts(placement.contractLine)}</div>
            </div>
          `)}
        </div>

        <!-- CYBERIMPACT ROADSHOW -->
        <div class="section">
          <div class="label">CyberImpact Roadshow</div>
          <h2>Forty people on a bus, ten cities, five days</h2>
          <div class="chips">
            ${cybersecurityRoadshowCities.map((city, i) => html`
              <span class="chip ${city.highlight ? "current" : ""}">${city.name}</span>
              ${i < cybersecurityRoadshowCities.length - 1 ? html`<span class="label">→</span>` : ""}
            `)}
          </div>
          <div class="frame wide">
            <img src="https://i.imgur.com/CqGRYkq.jpg" alt="CyberImpact Roadshow" loading="lazy" />
          </div>
          <p>
            After completing my placements, I was accepted into the <strong>CyberImpact Roadshow</strong>, an
            accredited field expedition run by the CSS programme. Twenty-two students from four faculties, plus
            mentors and people from the non-profit sector. One bus, more than 1,200 km across the Czech Republic,
            and a workshop in every city we stopped in.
          </p>
          <a
            class="plain callout press-card"
            href=${cybersecurityRoadshowArticleUrl}
            target="_blank"
            rel="noopener"
          >
            <div class="label label-row quiet"><span>In the press</span><span>Magazín M</span><span>9 June 2026</span></div>
            <h3><span lang="cs">MU vyslala do regionů kyberbus</span> <span aria-hidden="true">↗</span></h3>
            <p>Masaryk University's magazine on the roadshow: the route, the ten workshops and the questions people asked most. In Czech.</p>
          </a>
          <p>
            <strong>Every participant was required to attend all ten workshops,</strong> not just their own, in the
            spirit of peer and professional review. You watch how others facilitate, give and receive feedback, and
            build a shared picture of what actually works with different audiences. Each workshop runs for about two
            hours, co-facilitated with an academic expert.
          </p>
          <p>
            I facilitated the workshop in Ústí nad Labem, with a focus on device security. Topics
            included PIN and screen lock setup, automatic updates, the 3-2-1 backup rule for photos, password
            phrases, Bitwarden, and two-factor authentication, built for people with no assumed technical background
            and grounded in the kinds of fraud that actually target them. The full presentation is below.
          </p>
          <p>
            Afterwards, everyone contributes to a shared output, the <em>Kyberbezpečnostní atlas Česka 2026</em>,
            a practical guide for future educators working in the same space.
          </p>

          <div class="placement">
            <h3>Ústí nad Labem: Device Security</h3>
            <div class="with-float">
              <div class="frame float-right">
                <img src="https://i.imgur.com/zQiOn4G.jpg" alt="Workshop in Ústí nad Labem" loading="lazy" />
              </div>
              <p>
                The workshop ran on 20 May at the Knihovna Ústeckého kraje, co-facilitated with CSIRT-MU. The audience
                was general public with no assumed technical background. The session was designed for exactly the group
                that takes the most financial damage from digital fraud, not because they are the most frequently
                targeted, but because their average losses are higher. In 2023, the average damage from a single vishing
                attack in the Czech Republic was 300,000 CZK (roughly €12,000).
              </p>
              <p>
                The session covered eight topics in roughly 90 minutes: physical device protection, software updates,
                photo backup using the 3-2-1 rule (three copies of your data, on two different types of storage, with
                one kept offsite), notification privacy, app permissions, password phrases, Bitwarden, and two-factor
                authentication, with step-by-step instructions for both Android and iPhone throughout. The throughline
                was simple: every security measure you put in place buys you time. Time to hang up, call back on a
                number you found yourself, and ask someone you trust. The whole session was built around that idea, not
                around memorising rules.
              </p>
              <p>
                The hands-on activity asked participants to sort real messages, SMS, emails, described phone calls, into
                genuine or fraudulent, and mark the warning signals. Getting it wrong was part of the point. The three
                signals that run through every real attack, urgency, fear, and secrecy, are easy to spot in retrospect
                and much harder under pressure. Practising the recognition before it happens is the whole purpose.
              </p>
              <p>
                People didn't just listen. They set up two-factor authentication and passwords right there, step by
                step, with us. Participants left with the 4P rule (Přemýšlej, Prověř, Poraď se, Plať, meaning Think, Verify, Ask
                someone, then Pay), at least one setting changed on their own phone, and a printed checklist of ten
                things to have in place. The full methodical guide was produced as an open educational resource for
                future educators working in the same space.
              </p>
            </div>
          </div>

          <div class="cells">
            ${cybersecurityRoadshowDetails.map((cell) => html`
              <div class="cell">
                <div class="label">${cell.label}</div>
                <div>${cell.value}</div>
              </div>
            `)}
          </div>

          <div class="frame wide">
            <img src="https://i.imgur.com/gvAtj7L.jpg" alt="CyberImpact Roadshow expedition" loading="lazy" />
          </div>
        </div>

      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-cybersecurity": MMCybersecurity;
  }
}
