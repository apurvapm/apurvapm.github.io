---
title: "hex9 — an AlphaZero-style agent for 9×9 Hex"
excerpt: "A from-scratch AlphaZero-style agent for 9x9 Hex. C++ engine compiled to WebAssembly, PUCT search, and a self-play training loop gated against exhaustively solved positions. Runs entirely in the browser — watch the MCTS tree build while the agent thinks.<br/><img src='/images/hex9-thumbnail.png'>"
header:
  teaser: "hex9-thumbnail.png"
collection: portfolio
---

![hex9 board mid-game](/images/hex9-thumbnail.png)

[Play it in your browser →](https://apurvapm.github.io/hex9/)
&nbsp;|&nbsp;
[Source on GitHub →](https://github.com/apurvapm/hex9)

A hex game on 9X9 board. Red player connects top to bottom, blue player connects left to right. 
Alpha-zero style agent trained using MCTS and PUCT.
<!-- 
An AlphaZero-style agent for 9×9 Hex, trained offline and running entirely
client-side: the C++ game engine and search compile to WebAssembly, the
policy/value network exports to ONNX, and the browser demo visualizes the
MCTS tree as the agent thinks.

**Game core.** Header-only, templated board representation using an
incremental union-find with four virtual edge nodes for O(log n) win
detection, verified against a from-scratch flood-fill implementation across
20,000 random full-board colourings (Hex has a no-draw theorem — exactly one
player always wins, which makes this a strong correctness check). Also
includes the pie/swap rule, Zobrist hashing for reproducible replays, and an
exhaustive solver used as ground truth on small boards (2×2 through 4×4).

**Search.** Three engines share the board core: UCT/MCTS, alpha-beta with a
transposition table as a fixed yardstick, and PUCT (the AlphaZero variant)
with Dirichlet root noise and temperature sampling for self-play. The
evaluator is a template parameter, so the same tree code runs against
rollouts, a structural heuristic, or a neural network.

**Network and training.** A small residual network with policy and value
heads, exported to ONNX with numerical parity checked against PyTorch before
every write. A closed self-play loop (`training/loop.py`) bootstraps from a
connection-distance heuristic and improves monotonically across generations,
gated on positions with known ground truth so a smoothly falling loss can't
hide a broken trainer (e.g. a sign-inverted value head). Checkpoint strength
is tracked with paired, colour-balanced Elo matches between generations.

**Performance.** Self-play parallelizes across independent single-threaded
worker sessions rather than batching — measured to scale ~7× across 15 cores
on a 9×9 board, since a single convolution is too small to benefit from
intra-op parallelism. The WebAssembly build reaches ~85% of native
throughput with SIMD, single-threaded. -->

Full write-up of the verification methodology, search comparisons, and
training results is in the [project README](https://github.com/apurvapm/hex9#readme).
