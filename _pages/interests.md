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
  over the consequences of a move. *(Repo coming soon.)*

* **Microbenchmarking and optimization** — and exploring whether it can be
  automated. [low-latency-cpp-LOB](https://github.com/apurvapm/low-latency-cpp-LOB)

* **Chess**

* **Statistical arbitrage** — [StatArbBacktester](https://github.com/apurvapm/StatArbBacktester)

* **Agent program scheduling**

* **Speech ML** — [paper (OpenReview)](https://openreview.net/forum?id=Req3meXlcj) / [PDF](https://openreview.net/pdf?id=Req3meXlcj).
  I'll be presenting this as a poster at **NeurIPS 2026 in Sydney** — if you're
  attending, I'd love to meet and discuss research.

* **Speed cubing**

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
</style>

Projects
======

**[hex9](https://apurvapm.github.io/hex9/) — an AlphaZero-style agent for 9×9 Hex**

![hex9 board mid-game](/images/hex9-thumbnail.png)

[Play it in your browser →](https://apurvapm.github.io/hex9/)
&nbsp;|&nbsp;
[Source on GitHub →](https://github.com/apurvapm/hex9)

A hex game on 9X9 board. Red player connects top to bottom, blue player connects left to right.
Alpha-zero style agent trained using MCTS and PUCT.

Full write-up of the verification methodology, search comparisons, and
training results is in the [project README](https://github.com/apurvapm/hex9#readme).
