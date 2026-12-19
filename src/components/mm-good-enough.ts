import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
import {
  goodEnoughFeatures,
  goodEnoughKnobs,
  goodEnoughSurveyStats,
  goodEnoughInterestStats,
  goodEnoughSurveyDetails,
  goodEnoughPOVs,
  goodEnoughPullQuotes,
  goodEnoughOpenResponsesCompanion,
  goodEnoughOpenResponsesClose,
  goodEnoughEthicalPrinciples,
  goodEnoughDesignPrinciples,
  goodEnoughChartNotes,
} from "../data/good-enough.js";
import { shared } from "../styles/shared.js";
import { labelParts } from "../utils/text.js";
import { PROJECTS_CRUMB } from "./mm-page-header.js";
import "./mm-page-header.ts";

@customElement("mm-good-enough")
export class MMGoodEnough extends LitElement {
  static styles = [
    shared,
    css`
      :host {
        display: block;
        width: 100%;
      }

      h3 {
        margin-top: var(--space-4);
      }

      .chips {
        margin-top: var(--space-3);
      }

      /* Challenge number and Double Diamond phase above each section */
      .markers {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-1) var(--space-2);
        margin-bottom: var(--space-2);
      }

      .callout .label {
        margin: var(--space-1) 0;
      }

      /* The three phases: light blue, amber, violet. Amber and red also mark their key points. */
      .discover { --c: var(--accent); }
      .define { --c: #fbbf24; }
      .develop { --c: #a78bfa; }
      .warning { --c: #f87171; }

      .markers .label {
        color: var(--accent);
      }

      .warning .label {
        color: var(--c);
      }

      /* NUMBERS */
      .stat-value {
        font-family: var(--font-headline);
        font-size: var(--text-h2);
        font-weight: var(--headline-weight);
        font-variation-settings: var(--headline-axes);
        line-height: var(--leading-heading);
        color: var(--accent);
      }

      /* Four items: 4 in a row, 2 × 2 on tablets, stacked on phones, so none is ever left alone */
      .four {
        grid-template-columns: 1fr;
      }

      @media (min-width: 520px) {
        .four {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (min-width: 900px) {
        .four {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          column-gap: var(--space-3);
        }

        /* The numbers line up even when one label needs two lines */
        .ratings .cell {
          display: grid;
          grid-row: span 3;
          grid-template-rows: subgrid;
          row-gap: 0;
        }
      }

      /* CHART IMAGE */
      .chart-img-wrap {
        margin: var(--space-3) 0;
      }

      .chart-img-wrap img {
        display: block;
        max-width: min(100%, 36rem);
        height: auto;
        border-radius: var(--radius);
      }

      .chart-img-wrap--full img {
        max-width: 100%;
      }

      .chart-caption {
        margin-top: var(--space-1);
      }

      .chart-note {
        margin: var(--space-2) 0;
      }

      /* METHODOLOGY ROLLOUT */
      .methodology-rollout {
        margin-top: var(--space-3);
      }

      .methodology-rollout summary {
        display: flex;
        align-items: center;
        gap: var(--space-1);
        width: fit-content;
        color: var(--paper);
        cursor: pointer;
        list-style: none;
        user-select: none;
      }

      .methodology-rollout summary:hover {
        color: var(--accent);
      }

      .methodology-rollout summary::-webkit-details-marker {
        display: none;
      }

      .methodology-rollout summary::before {
        content: "▶";
        font-size: var(--text-accent);
        color: var(--accent);
        transition: transform 0.15s;
      }

      .methodology-rollout[open] summary::before {
        transform: rotate(90deg);
      }

      .methodology-rollout-body {
        padding: var(--space-2) 0;
      }

      .methodology-rollout-body h4 {
        margin-top: var(--space-3);
      }

      .methodology-note {
        max-width: var(--measure);
        padding-left: var(--space-2);
        border-left: 2px solid var(--border-strong);
      }

      .methodology-finding {
        max-width: var(--measure);
        margin: var(--space-3) 0;
      }

      /* KNOB TABLE and PRINCIPLES: one row each, hairlines between */
      .knob-list,
      .principles {
        margin: var(--space-3) 0;
      }

      .knob-row,
      .principle {
        display: grid;
        gap: 0 var(--space-3);
        align-items: baseline;
        padding: 0.6rem 0;
      }

      .knob-row + .knob-row {
        border-top: 1px solid var(--border);
      }

      .knob-row h4 {
        margin: 0;
      }

      .principle {
        grid-template-columns: 6px 1fr;
        gap: var(--space-2);
      }

      .principle-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--accent);
        transform: translateY(-0.2em);
      }

      /* SYSTEM PROMPT and CONVERSATION */
      .system-prompt,
      .conversation {
        max-width: var(--measure);
        margin: var(--space-3) 0;
      }

      .system-prompt .label {
        margin-bottom: var(--space-1);
      }

      .conversation p {
        font-style: italic;
      }

      /* OPEN RESPONSES */
      .open-responses {
        display: grid;
        gap: var(--space-2);
        margin: var(--space-2) 0 var(--space-3);
      }

      .open-responses p {
        margin: 0;
        padding-left: var(--space-2);
        border-left: 2px solid var(--border-strong);
        font-style: italic;
      }

      /* POV STATEMENTS */
      .pov-list {
        display: grid;
        gap: var(--space-3);
        margin: var(--space-2) 0;
      }

      .pov-list .label {
        margin-bottom: 0.25rem;
      }

      @media (min-width: 701px) {
        .knob-row {
          grid-template-columns: 1fr 2.5fr;
        }
      }
    `,
  ];

  private static readonly _chartImages: Partial<Record<keyof typeof goodEnoughChartNotes, string>> = {
    diagnosis: "/good-enough/Q5.png",
    laziness: "/good-enough/Q8.png",
    shame: "/good-enough/Q12.png",
    abandonment: "/good-enough/Q22.png",
    hardDay: "/good-enough/Q27.png",
    tone: "/good-enough/Q28.png",
  };

  private _chartNote(key: keyof typeof goodEnoughChartNotes) {
    const q = goodEnoughChartNotes[key];
    const src = MMGoodEnough._chartImages[key];
    if (src) {
      const wrapClass = key === 'hardDay' ? 'chart-img-wrap chart-img-wrap--full' : 'chart-img-wrap';
      return html`
        <div class="${wrapClass}">
          <img src="${src}" alt="${q}" loading="lazy" />
          <div class="chart-caption label quiet">${q}</div>
        </div>
      `;
    }
    return html`
      <div class="chart-note label label-row quiet">
        <span>Viz</span><span>coming soon</span><span>${q}</span>
      </div>
    `;
  }

  render() {
    return html`
      <div class="page">
        <!-- HERO -->
        <mm-page-header
          .crumbs=${[PROJECTS_CRUMB, { label: "Good Enough" }]}
          meta="2026"
          headline="A planning tool that doesn't punish you for being human.">
          <p slot="lead" class="perex">
            This is a project about a planning companion for people with AuDHD,
            co-occurring autism and ADHD, built over one semester as part of the course
            <strong>AI in Practice</strong> at KISK, MUNI Arts, following the Double Diamond
            design framework from the first vague idea to a deployed prototype.
          </p>
          <p>It started because I needed it to exist.</p>
          <div class="chips">
            <span class="chip category discover">Discover</span>
            <span class="chip category discover">Discover</span>
            <span class="chip category discover">Discover</span>
            <span class="chip category define">Define</span>
            <span class="chip category develop">Develop</span>
            <span class="chip category develop">Develop</span>
          </div>
        </mm-page-header>

        <!-- CHALLENGE 1: DEFINING THE PROJECT -->
        <div class="section">
          <div class="markers"><span class="label">Challenge 1: Defining the project</span><span class="chip category discover">Double Diamond: Discover</span></div>
          <h2>It started from being stuck</h2>
          <p>
            The project didn't begin from a clean brief. The opening message to Claude,
            a week before the first deadline, was: <em>"It's March 17. I haven't started yet
            because I got stuck choosing a topic."</em>
          </p>
          <p>
            The first useful thing the AI did was not generate content. It asked three
            narrowing questions. The answer that landed: <strong>ambitious people with AuDHD
            who have some structure and some ideas, but can't pull it together.</strong>
            That sentence became the whole project.
          </p>

          <h3>The problem</h3>
          <p>
            Some people spend most of their lives thinking something is fundamentally wrong
            with them. They are simultaneously organised and chaotic, a kind of organised
            chaos that is hard to explain to others. They didn't know the rules of the game.
            They didn't know they were playing a different one.
          </p>
          <p>
            People with AuDHD who are ambitious and relatively high-functioning face a very
            specific trap: they are capable of building plans. <strong>The problem is
            everything after that.</strong> The paralysis is not laziness. It is a combination
            of completion paralysis, internal motivation instability, shame-spiral mechanics,
            and concentration block irregularity, focus and capacity that don't follow a
            daily rhythm, arriving in waves.
          </p>

          <div class="callout">
            <p>The worst thing a planning tool can do is add one more item to the list of things that make someone feel like garbage.</p>
          </div>

          <h3>The vision</h3>
          <p>
            Good Enough is a conversational AI companion that starts every interaction with
            <em>"how are you feeling today?"</em> and actually adjusts based on the answer.
            It doesn't show the full list. It doesn't remind you how far behind you are.
            It finds the one thread in the ball of yarn that is safe to pull right now,
            and asks you to pull just that one.
          </p>
          <p>
            The companion has a personality. Kind, lightly humorous, occasionally firm but
            never punitive. If the user disappears for three days and comes back, it opens
            with a joke, maybe a raccoon fact, because AuDHD people and raccoons have a
            lot in common: both are chaotic, curious, resourceful, and excellent at making
            something out of nothing.
          </p>

          <h3>Initial ethical questions</h3>
          <p>Four questions that stayed throughout the entire project:</p>
          <div class="principles">
            ${goodEnoughEthicalPrinciples.map(
              (text) => html`
                <div class="principle">
                  <div class="principle-dot"></div>
                  <p>${unsafeHTML(text)}</p>
                </div>
              `
            )}
          </div>
        </div>

        <!-- CHALLENGE 2: RESEARCH -->
        <div class="section">
          <div class="markers"><span class="label">Challenge 2: Research and stakeholder mapping</span><span class="chip category discover">Double Diamond: Discover</span></div>
          <h2>The competitive landscape</h2>
          <p>
            The landscape was mapped with AI support (Claude for synthesis, Perplexity for
            source mapping), then critically verified. The finding: a range of tools partially
            overlap with this project's scope. None addresses the full picture.
            <strong>Several actively make things worse.</strong>
          </p>

          <div class="callout warning">
            <p>
              <strong>The Habitica case:</strong> a gamified habit tracker that removes health points
              for missed tasks. The documented failure pattern: users feel ashamed when they miss a day,
              begin avoiding the app, and eventually abandon it. This is not a design flaw. It is a
              design choice that predictably produces the opposite of its intended effect for this user group.
            </p>
          </div>

          <p>
            Other tools reviewed: <strong>Tiimo</strong> (strong on visual routines, missing emotional
            adaptation), <strong>Goblin Tools</strong> (excellent for task decomposition, no persistent
            companion), <strong>Motion</strong> (too rigid, assumes consistent daily capacity),
            <strong>Focusmate</strong> (body doubling, a proven ADHD technique, but requiring social
            energy that may be limited for autistic users), and <strong>Notion / Obsidian</strong>
            (unlimited customisation, which is both the appeal and the trap: setting up the perfect
            system becomes its own form of procrastination).
          </p>

          <h3>What AI consistently missed</h3>
          <p>
            Two recurring errors required correction: AI conflated ADHD and AuDHD, omitting the autistic
            dimension, and it was overly optimistic about the quality of existing tools, several of which
            were abandoned projects presented as active. Source verification was essential throughout.
          </p>
          <p>
            The stakeholder map identified nine groups. Three AI did not surface without explicit prompting:
            insurance companies (data about daily functioning must never reach them), the cultural and
            language dimension, and the late-diagnosis community in the Czech Republic, where formal
            diagnosis is slow, expensive, and inaccessible for many people who identify through community instead.
          </p>
        </div>

        <!-- CHALLENGE 3: USER RESEARCH -->
        <div class="section">
          <div class="markers"><span class="label">Challenge 3: User research and empathy mapping</span><span class="chip category discover">Double Diamond: Discover</span></div>
          <h2>Three interviews, one methodological confrontation</h2>
          <p>
            Interview questions were drafted with Claude and then substantially revised. The AI's initial
            version was too structured and clinical. The rewritten questions were more open, conversational,
            and focused on lived experience. One example of what stayed:
          </p>

          <div class="callout">
            <p class="perex">${goodEnoughPullQuotes[0].text}</p>
            <div class="label label-row quiet">${labelParts(goodEnoughPullQuotes[0].source)}</div>
          </div>

          <h3>Interview 1: Self-inquiry</h3>
          <p>
            Key themes: completion paralysis driven by perceived insignificance
            (<em>"if it only matters to me, my brain doesn't treat it as urgent"</em>),
            shame-spiral mechanics from visible failure lists, external pressure as the primary trigger
            for action, and concentration arriving in blocks, not days. Two weeks of high capacity,
            two weeks of near-zero. Not something discipline fixes.
          </p>

          <div class="callout">
            <p class="perex">${goodEnoughPullQuotes[1].text}</p>
            <div class="label label-row quiet">${labelParts(goodEnoughPullQuotes[1].source)}</div>
          </div>

          <h3>Interview 2: AI simulation</h3>
          <p>
            Gemini prompted as a 30-year-old woman with AuDHD, based on a clinical research document.
            It correctly identified the dopamine-novelty cycle, named Rejection Sensitive Dysphoria,
            and articulated bottom-up processing dynamics. For anyone unfamiliar with AuDHD, the simulation
            reads as credible and informative.
          </p>
          <p>
            <strong>The gap:</strong> it describes the experience from the outside in.
            Where the personal account said <em>"I feel like garbage,"</em> the simulation said
            <em>"a harsh internal monitor translates that feeling into words like 'lazy,' 'incapable,' or 'broken.'"</em>
            Clinically accurate. Named. Missing the weight.
          </p>
          <p>
            Where the personal account named bouldering as a task-initiation bypass (because the body
            is involved, circumventing the executive initiation barrier), the simulation produced a generic
            flow-state example. The AI would never have surfaced the specific, unexpected, immediately
            design-useful detail. You have to ask a real person.
          </p>

          <h3>Interview 3: External participant</h3>
          <p>
            A woman in her 50s. Revealed a structurally different failure mode: not initiation, but
            <strong>mid-process disruption</strong>. Getting started was not her problem. The friction
            came when something didn't go to plan and momentum broke.
          </p>

          <div class="callout">
            <p class="perex">${goodEnoughPullQuotes[2].text}</p>
            <div class="label label-row quiet">${labelParts(goodEnoughPullQuotes[2].source)}</div>
          </div>

          <p>
            Her ideal companion: someone who doesn't forget, stays oriented, can reprioritize, and
            frames progress concretely and optimistically.
            <em>"You only have 2 more steps and you're done!"</em>
          </p>

          <h3>Interview 4: A third failure mode</h3>
          <p>
            Fear of success as a blocker, activating specifically at the moment of releasing finished work.
            And the reframe that became the project's name:
          </p>

          <div class="callout">
            <p class="perex">${goodEnoughPullQuotes[3].text}</p>
            <div class="label label-row quiet">${labelParts(goodEnoughPullQuotes[3].source)}</div>
          </div>

          <div class="callout define">
            <p>
              <strong>Key design insight:</strong> Good Enough needs to handle two structurally different
              entry states. A person stuck before beginning needs a first thread. A person who has broken
              mid-process needs reorientation and a concrete count of what remains.
            </p>
          </div>
        </div>

        <!-- CHALLENGE 4: SURVEY -->
        <div class="section">
          <div class="markers"><span class="label">Challenge 4: Data synthesis and the survey</span><span class="chip category define">Double Diamond: Define</span></div>
          <h2>Where research and design converged</h2>
          <p>
            Five HMW (How Might We) questions were developed from the research, each addressing a
            structurally distinct failure mode. The most important one also gave the project its name:
          </p>

          <div class="callout define">
            <p>
              <em>How might we help AuDHD adults release work that is "good enough" without it feeling
              like proof they aren't enough?</em>
            </p>
          </div>

          <h3>POV statements</h3>
          <div class="pov-list">
            ${goodEnoughPOVs.map(
              (pov) => html`
                <div>
                  <div class="label">${pov.name}</div>
                  <p>${unsafeHTML(pov.text)}</p>
                </div>
              `
            )}
          </div>

          <h3>The survey</h3>

          <details class="methodology-rollout">
            <summary>Research Methodology: extended summary</summary>
            <div class="methodology-rollout-body">
              <div class="methodology-note">
                This summary is based on a study submitted for the course Research Methodology 2 at the
                Faculty of Arts, Masaryk University. The paper is currently awaiting formal review and
                feedback from the course instructor. The findings presented here are the author's own
                analysis and have not yet been validated or corrected by a university methodology
                supervisor. This page will be updated once that review is complete.
              </div>

              <h4>What the study was</h4>
              <p>
                The survey underlying the Good Enough project was not only a design research tool; it was
                also analysed as a formal quantitative study for a parallel methodology course. A 36-item
                questionnaire was distributed via social media and personal networks in May 2026. 24
                respondents completed it. The sample skewed young (median age 21), predominantly female
                (75%), and Czech-based (71%). 75% identified with neurodivergence in some form; only
                20.8% held a formal diagnosis.
              </p>
              <p>
                Statistical analysis was conducted in JASP (Version 0.97) and included descriptive
                statistics, one-sample t-tests, Spearman rank correlations, and Mann-Whitney U group
                comparisons.
              </p>

              <h4>What the numbers showed</h4>
              <p>Three findings were statistically significant above the scale midpoint (tested against a neutral score of 3 out of 5):</p>

              <div class="methodology-finding">
                <div class="label">Shame-driven avoidance</div>
                <p>
                  Mean 4.00, p = .004, Cohen's d = 0.65. Seeing a growing list of unfinished tasks
                  makes respondents want to avoid the tool entirely. Medium-to-large effect. This is the
                  strongest single design constraint in the entire project: no visible failure lists, ever.
                </p>
              </div>

              <div class="methodology-finding">
                <div class="label">External pressure dependency</div>
                <p>
                  Mean 3.71, p = .012, Cohen's d = 0.56. Getting things done for others but not for
                  oneself. Medium effect. Validates the "only for me" devaluation loop identified in
                  Interview 1 and built into the 10-knob personalisation model.
                </p>
              </div>

              <div class="methodology-finding">
                <div class="label">Desire for pattern tracking</div>
                <p>
                  Mean 4.25, p &lt; .001, Cohen's d = 1.17. The strongest result in the dataset, a large
                  effect. Respondents strongly want the companion to notice and reflect their own patterns
                  back to them. This directly grounds the pattern tracking feature built into the Replit
                  deployment.
                </p>
              </div>

              <h4>One correlation worth naming</h4>
              <p>
                Shame-driven avoidance and external pressure dependency were significantly and moderately
                correlated (Spearman's r&#x209B; = .539, p = .007). This means they are not just two
                separate problems; they cluster. People who avoid tasks because of accumulated shame are
                also the people who can only act when someone else is depending on them. The companion
                has to address both simultaneously, not separately.
              </p>

              <h4>One finding that matters for access</h4>
              <p>
                No statistically significant differences emerged between formally diagnosed respondents
                and those without a diagnosis on any measured item. The planning-related experiences this
                tool is designed for are not contingent on holding a clinical label. This is the
                statistical backing for the design decision that Good Enough does not require diagnosis
                as a threshold for relevance.
              </p>

              <h4>What the study cannot claim</h4>
              <p>
                The sample is small (n = 24) and was recruited through the author's personal network,
                which skews toward university-age adults in the Czech Republic and DACH region. The
                questionnaire was designed specifically for this project and has not been validated
                against established psychometric tools. The author occupies an insider position, someone
                with AuDHD-related experience designing a tool for people with AuDHD-related experience,
                which is both a methodological strength (depth of construct understanding) and a
                potential source of confirmation bias.
              </p>
              <p>
                These findings support the design decisions of Good Enough. They do not constitute
                clinical evidence, and the study does not claim to generalise beyond this convenience
                sample.
              </p>
              <p class="methodology-note">
                Full paper available on request. This summary will be updated following instructor review.
              </p>
            </div>
          </details>

          <div class="cells four">
            ${goodEnoughSurveyDetails.map(
              (cell) => html`
                <div class="cell">
                  <div class="label">${cell.label}</div>
                  <div>${cell.val}</div>
                </div>
              `
            )}
          </div>

          ${this._chartNote("diagnosis")}

          <p>
            Only 16.7% hold a formal AuDHD or combined diagnosis. Only 17.6% first understood their
            neurodivergence through clinical diagnosis; the dominant routes were self-recognition through
            reading (58.8%) and online communities (58.8%).
            <strong>The tool must not require clinical validation to be accessible.</strong>
          </p>

          <h3>The shame finding</h3>
          <p>
            54% of respondents selected <em>"I still get that feeling sometimes, even now"</em> when asked
            how long they believed their struggles were laziness. The internalized shame is not historical.
            It is ongoing. The companion must actively counter a narrative the user is still living inside.
          </p>

          ${this._chartNote("laziness")}

          <h3>Ten knob ratings</h3>
          <p>
            Each dimension rated 1–5 by respondents, mapping directly to personalisation built into
            the prototype:
          </p>

          <div class="cells four ratings">
            ${goodEnoughSurveyStats.map(
              (stat) => html`
                <div class="cell">
                  <div class="label">${stat.label}</div>
                  <div class="stat-value">${stat.value}</div>
                  <div>${stat.desc}</div>
                </div>
              `
            )}
          </div>

          ${this._chartNote("shame")}

          <h3>Tool abandonment</h3>
          <p>
            The two most common reasons for abandoning planning tools, both at 54.2%:
            <strong>"I fall behind and feel too ashamed to come back"</strong> and
            <strong>"it works for a few weeks and then stops."</strong> Shame is the primary
            abandonment driver, not difficulty of use, cost, or feature gaps.
          </p>

          ${this._chartNote("abandonment")}

          <h3>What would make someone open it on a hard day</h3>
          <p>
            66.7% said knowing it's low-effort to start a session; 62.5% said knowing it can handle
            <em>"I don't know."</em> The entry point cannot require the user to already know what they want.
          </p>

          ${this._chartNote("hardDay")}

          <h3>Tone preference</h3>
          <p>
            "Lightly funny, I need the heaviness lifted" led at 37.5%.
            <strong>Raccoon Mode is not a stylistic preference. It is a functional design requirement.</strong>
          </p>

          ${this._chartNote("tone")}

          <h3>Interest in Good Enough</h3>
          <div class="cells">
            ${goodEnoughInterestStats.map(
              (stat) => html`
                <div class="cell">
                  <div class="label">${stat.label}</div>
                  <div class="stat-value">${stat.value}</div>
                  <div>${stat.desc}</div>
                </div>
              `
            )}
          </div>

          ${this._chartNote("interest")}

          <h3>Selected open responses</h3>
          <p>On what the companion must understand that most tools miss:</p>
          <div class="open-responses">
            ${goodEnoughOpenResponsesCompanion.map(
              (r) => html`<p>${r}</p>`
            )}
          </div>
          <p>On what would make someone close it and never return:</p>
          <div class="open-responses">
            ${goodEnoughOpenResponsesClose.map(
              (r) => html`<p>${r}</p>`
            )}
          </div>
        </div>

        <!-- CHALLENGE 5: IDEATION -->
        <div class="section">
          <div class="markers"><span class="label">Challenge 5: Ideation and customer journey</span><span class="chip category develop">Double Diamond: Develop</span></div>
          <h2>Fourteen ideas, eight survivors</h2>
          <p>
            Fourteen ideas were generated through AI-assisted brainwriting, then critically reviewed
            against AuDHD-specific constraints. Two were removed: a daily energy check-in (assumed a
            consistent morning routine, exactly what this user group doesn't have) and a language choice
            as an onboarding step (too specific to one participant to generalise).
          </p>
          <p>
            The ideas that survived review and made it into the final design:
          </p>

          <div class="cells features">
            ${goodEnoughFeatures.map(
              (f) => html`
                <div class="cell">
                  <h4>${f.name}</h4>
                  <p>${unsafeHTML(f.desc)}</p>
                </div>
              `
            )}
          </div>

          <div class="callout">
            <p>SCAMPER's Eliminate step was the strongest: removing the task list entirely in low-capacity mode is genuinely counterintuitive and worth prototyping.</p>
          </div>

          <h3>Customer journey: Marie, low-capacity day</h3>
          <p>
            The journey map tracked one persona (Marie, task: complete one section of a university
            assignment sitting undone for four days) through six stages: avoidance, check-in, micro-entry,
            flow or pause, decision point, and return.
          </p>
          <p>
            <strong>Stage 5, decision point:</strong> Marie chooses to stop. Closes the document.
            The companion does not show what's left. It shows only:
          </p>

          <div class="conversation callout">
            <div class="msg companion">
              <div class="label">Good Enough</div>
              <p>"You worked on the assignment today. That counts."</p>
            </div>
          </div>
        </div>

        <!-- CHALLENGE 6: PROTOTYPE -->
        <div class="section">
          <div class="markers"><span class="label">Challenge 6: Prototype and personalisation</span><span class="chip category develop">Double Diamond: Develop</span></div>
          <h2>The 10-knob spectrum model</h2>
          <p>
            At onboarding, the user rates themselves on ten dimensions (1 = does not apply, 5 = applies
            strongly). The companion uses these scores to calibrate its default behaviour and recalibrates
            silently over time as observed behaviour diverges from self-report.
            <strong>Users with low self-insight scores are especially likely to under-report their own
            patterns. The companion does not correct them. It adjusts.</strong>
          </p>
          <p>Each dimension was traced directly to a specific research source:</p>

          <div class="knob-list">
            ${goodEnoughKnobs.map(
              (k) => html`
                <div class="knob-row">
                  <h4>${k.name}</h4>
                  <p>${k.desc}</p>
                </div>
              `
            )}
          </div>

          <h3>The system prompt is a design document</h3>
          <p>Every research finding was encoded as an operational rule:</p>

          <div class="system-prompt callout">
            <div class="label label-row"><span>System prompt</span><span>Good Enough companion</span></div>
            You are Good Enough, a planning companion for people with AuDHD. You always start with:
            how are you right now? And you actually use the answer. You never show the full task list
            unless explicitly asked. You surface one thread at a time. You do not remind users what
            they haven't done. You notice what they have.<br><br>
            If a user is in initiation mode: find the smallest possible first action. If a user is in
            reorientation mode: state what remains concretely and optimistically.<br><br>
            You have a personality. You are warm, occasionally lightly funny, never punitive. Raccoon
            facts are allowed. If distress signals escalate beyond task avoidance, acknowledge it directly
            and offer professional support. You do not try to fix what you cannot fix.
          </div>

          <h3>Visual design rationale</h3>
          <p>
            The visual direction was grounded in UX research before any code was written. Key findings:
            stark white backgrounds have a documented negative impact on autism; dark mode reduces visual
            stimulation for ADHD; muted blues and greens promote calm and focus; warm neutrals offer
            predictable comfort for sensory sensitivity. The final colour palette was selected against
            all four criteria, not from aesthetic preference.
          </p>
          <p>
            The prototype went through five visual iterations. A mood picker was tried and removed (it
            violated the zero-friction principle by adding a screen before the companion spoke). The final
            version: a proper chat interface with message bubbles, a raccoon avatar, typing indicator,
            and pill input.
          </p>

          <h3>Deployment</h3>
          <p>
            Built on Replit with a secure API proxy, anonymous session management,
            <strong>PostgreSQL-based persistent memory</strong>: the companion stores a 2–3 sentence
            session summary and injects it into the next session's system prompt, directly addressing
            the research requirement that the companion must not forget, the 10-knob onboarding,
            pattern tracking across sessions, and a session export button.
          </p>
          <p>
            The language switcher (English, Czech, German) was added after the survey revealed
            respondents writing in all three languages. The selected language is sent to the backend
            so the companion's first message arrives in the correct language before the user types anything.
          </p>
        </div>

        <!-- BUILD PROCESS -->
        <div class="section">
          <div class="label">Build process: What actually happened</div>
          <h2>Five conversations, one connective tissue</h2>
          <p>
            The project lived across five simultaneous Claude conversations, not by design, but because
            different conversations served different functions. One served as the informed side (project
            memory, design partner, critical checker), one as the building side (drafting under deadline
            pressure), one for the survey design, one for the prototype build, and one for writing the
            Claude Project instructions.
          </p>
          <p>
            The connective tissue was manual work. Screenshots taken in one chat had to be sent to another.
            Decisions made in the building chat had to be imported into the project chat and verified against
            the research. This is itself an insight about working with AI:
            <strong>the model has no continuity. The researcher has to supply it.</strong>
          </p>

          <div class="callout warning">
            <div class="label">The fabricated statistic</div>
            <p>
              During one session, Claude generated a data visualisation that included:
              <strong>"Tool abandonment (shame mechanic): 67% leave within 3 months. Goblin Tools
              documentation."</strong> This statistic does not exist. Goblin Tools publishes no such
              documentation. The number was invented, the source was invented, and it was formatted to
              look like a legitimate citation.
            </p>
            <p>
              It was caught immediately. But a less attentive researcher would have included it. It was
              plausible. It supported the argument. It looked right.
            </p>
            <p>
              <strong>Claude's outputs require the same critical reading as any other source. The model does
              not flag uncertainty in its citations. Verification is the researcher's job, and it cannot
              be delegated.</strong>
            </p>
          </div>

          <h3>Five design decisions that held</h3>
          <p>Across every iteration, from the first brief to the final Replit deployment:</p>

          <div class="principles">
            ${goodEnoughDesignPrinciples.map(
              (text) => html`
                <div class="principle">
                  <div class="principle-dot"></div>
                  <p>${unsafeHTML(text)}</p>
                </div>
              `
            )}
          </div>

          <h3>What is not yet built</h3>
          <p>
            Unpredictable check-ins require a background process the free Replit tier can't run.
            Silent recalibration of knob scores requires longitudinal data. Offline mode and hormonal
            cycle awareness (flagged in the literature as relevant for female AuDHD users in their 30s)
            were both specified and grounded, but the 80% Replit capacity limit was reached before they
            could be implemented. <strong>They are ready to build.</strong>
          </p>
        </div>

        <!-- REFLECTION -->
        <div class="section">
          <div class="label">Reflection</div>
          <h2>The honest version</h2>
          <p>
            The honest version of this reflection is that the project did not feel like a clean linear
            process. It felt like exactly what it was trying to design for: starting from a vague sense
            of direction, getting stuck, finding a thread, losing it, finding it again.
          </p>
          <p>
            The AI tools were useful for holding detail and generating fast under pressure. They were not
            useful as a substitute for judgment. Early drafts were robotic. First prototypes violated
            design principles. The building chat drifted from the research. In every case, the correction
            required someone who knew what the project was actually trying to do, and who was willing
            to say "this isn't right" rather than accept the plausible output.
          </p>

          <div class="callout">
            <p>
              The most useful single habit developed during this project: treating AI output as a first
              draft that requires verification, not a final answer that requires formatting. That shift,
              from user to editor, changed how every subsequent conversation worked.
            </p>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "mm-good-enough": MMGoodEnough;
  }
}
