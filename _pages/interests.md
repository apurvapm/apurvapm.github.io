---
layout: single
title: "Interests & Projects"
permalink: /interests/
author_profile: true
---

Interests
======

Projects / areas I am interested in / currently working on.

* **Market making** — queue position modeling and market response modeling. Much
  like a game such as chess: a small set of rules, an opponent, and a search
  over the consequences of a move. [queue-position-adverse-selection](https://github.com/apurvapm/queue-position-adverse-selection)

* **Microbenchmarking and optimization** — and exploring whether it can be
  automated. [low-latency-cpp-LOB](https://github.com/apurvapm/low-latency-cpp-LOB)

* **Chess**

* **Statistical arbitrage** — [StatArbBacktester](https://github.com/apurvapm/StatArbBacktester)

* **Agent program scheduling**

* **Speech ML** — [paper (OpenReview)](https://openreview.net/forum?id=Req3meXlcj) / [PDF](https://openreview.net/pdf?id=Req3meXlcj).
  I'll be presenting this as a poster at **NeurIPS 2026 in Sydney** — if you're
  attending, I'd love to meet and discuss research.

* <strong class="cube-text"><span>S</span><span>p</span><span>e</span><span>e</span><span>d</span><span>&nbsp;</span><span>c</span><span>u</span><span>b</span><span>i</span><span>n</span><span>g</span></strong>

<details class="cube-quote">
<summary>“There are 901 quadrillion possible configurations of a rubik's cube, yet no matter how it is scrambled, it can theoretically be restored within 20 or fewer moves. All you have to do is find it.”</summary>
<p>“Life has endless possibilities, no matter how tangled or hopeless a situation feels, a solution is always just a few right turns away.”</p>
</details>

<style>
  details.cube-quote {
    margin: 0.6em 0 1.4em 1.5em;
    max-width: 55em;
  }
  details.cube-quote summary {
    cursor: pointer;
    list-style: none;
    font-style: italic;
  }
  details.cube-quote summary::-webkit-details-marker {
    display: none;
  }
  details.cube-quote summary::before {
    content: "❝ ";
    font-style: normal;
  }
  details.cube-quote[open] summary {
    opacity: 0.6;
  }
  details.cube-quote p {
    font-style: italic;
    margin-top: 0.8em;
    padding-left: 1em;
    border-left: 3px solid var(--global-border-color, #ddd);
  }

  .cube-text span:nth-child(6n+1) { color: #b71234; }
  .cube-text span:nth-child(6n+2) { color: #ff5800; }
  .cube-text span:nth-child(6n+3) { color: #ffd500; }
  .cube-text span:nth-child(6n+4) { color: #009b48; }
  .cube-text span:nth-child(6n+5) { color: #0051ba; }
  .cube-text span:nth-child(6n+6) {
    color: #ffffff;
    -webkit-text-stroke: 0.6px #23262b;
    text-stroke: 0.6px #23262b;
    paint-order: stroke fill;
  }
</style>

Projects
======

**[liar's dice](https://apurvapm.github.io/liars-dice/) — probability, Bayesian inference and equilibrium play**

<a class="project-card" href="https://apurvapm.github.io/liars-dice/" target="_blank" rel="noopener">
  <img src="/images/liars-dice-thumbnail.svg" alt="Illustration of dice and poker chips on a table">
  <span class="project-card__caption">Play against Random, Binomial&#8209;EV, Bayesian and CFR+ equilibrium bots in your browser</span>
</a>

[Play it in your browser →](https://apurvapm.github.io/liars-dice/)
&nbsp;|&nbsp;
[Source on GitHub →](https://github.com/apurvapm/liars-dice)

A full probabilistic treatment of the bluffing game **Liar's Dice (Perudo)**, built in
five parts: exact bid odds; a Bayesian opponent model that infers an opponent's hidden
dice from their bids; a CFR+ solver for the Nash equilibrium of the heads-up one-die
game (exploitability of 8&nbsp;&times;&nbsp;10&#8315;&#8310; chips/game after 1,000
iterations); exact exploitability measurements for every agent; and seeded tournaments
analysed with confidence intervals and Elo ratings.

Full methodology, equilibrium analysis, and tournament results are in the
[project README](https://github.com/apurvapm/liars-dice#readme).

---

**[hex9](https://apurvapm.github.io/hex9/) — an AlphaZero-style agent for 9×9 Hex**

![hex9 board mid-game](/images/hex9-thumbnail.png)

[Play it in your browser →](https://apurvapm.github.io/hex9/)
&nbsp;|&nbsp;
[Source on GitHub →](https://github.com/apurvapm/hex9)

A hex game on 9X9 board. Red player connects top to bottom, blue player connects left to right.
Alpha-zero style agent trained using MCTS and PUCT.

Full write-up of the verification methodology, search comparisons, and
training results is in the [project README](https://github.com/apurvapm/hex9#readme).

Notes
======

* **Linear Algebra** — [notes](https://github.com/apurvapm/Linear-Algebra-notes/tree/main)
* **Algorithmic Game Theory** — [notes (PDF)](https://github.com/apurvapm/Algorithmic-Game-Theory/blob/main/Game_Theory.pdf)
* **Convex Optimization** *(coming soon)*

<style>
  .project-card {
    display: block;
    position: relative;
    max-width: 32em;
    margin: 1em 0 0.6em;
    overflow: hidden;
    border-radius: 8px;
    border: 1px solid var(--global-border-color, #ddd);
  }
  .project-card img {
    display: block;
    width: 100%;
    height: auto;
    transition: transform 0.35s ease;
  }
  .project-card:hover img,
  .project-card:focus img {
    transform: scale(1.08);
  }
  .project-card__caption {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    margin: 0;
    padding: 1.6em 1em 0.7em;
    font-size: 0.85em;
    color: #fff;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.78), rgba(0, 0, 0, 0));
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.35s ease, transform 0.35s ease;
  }
  .project-card:hover .project-card__caption,
  .project-card:focus .project-card__caption {
    opacity: 1;
    transform: translateY(0);
  }
</style>
