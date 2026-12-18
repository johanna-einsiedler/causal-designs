# Causal Designs

A dictionary of research designs, taken from a textbook and checked in simulated worlds.

Live: https://johanna-einsiedler.github.io/causal-designs/

A design is a path of four layers: a target, the assumptions that identify it, an estimand, and an estimator of
that estimand. Each layer is written as a formal record. Code then runs every design in simulated worlds: one
where every assumption holds, one where only the design's own assumptions hold, and worlds where one of them is
violated at a time. A design passes a world if its estimand agrees with its target there and its estimate with
its estimand, within four standard errors or 2%.

So far the dictionary covers one chapter: Scott Cunningham, *Causal Inference: The Mixtape*, chapter 7
(Instrumental Variables).

## Contents

- `index.html`: the graph from targets to estimands to estimators. A path through it is a design.
- `designs/`: one page per design, grouped by family. A page holds the design's DAG, its path, its assumptions
  with their source, the functions for the estimand and the estimator, the designs that assume more or less
  on the same path, what was checked, and the adversary checks: one line per round.
- `targets/`: one page per target, with the designs that identify it.
- `assumptions/`: one page per assumption, with its small graph or, where it is not about a link, its
  formula, the designs that assume it, the worlds in which it alone is violated, the worlds that led to it
  where a design took it after failing, and the code of its test.
- `worlds/`: one page per world. A page holds the world's DAG, the spread of every variable, the assumptions
  that hold and that are violated in it, the designs that pass and that do not, and what is needed to build
  the world again.
  The data set the chapter uses is listed as one more world; there a design's estimate is set beside the
  number the chapter's own code prints.
  A world in which a design failed although its assumptions held is listed too: a world with one mechanism
  added by the adversary, with the mechanism in words, the numbers, what followed, and its code.
- `about.html`: how the site is made, what was checked, and what is not covered.
- `site.css`, `site.js`: the stylesheet and the script that highlights a path on the front page.

The pages are static and written by code; none is edited by hand. There is no build step and no outside
library.

## What to keep in mind

- The functions, the tests and the worlds were written by language models, each from one piece of a design
  only. They are shown in full so that they can be read.
- Every verdict is relative to the worlds. A design that passes in them may still rest on something nobody
  stated. An adversary, a model that looks for a mechanism the worlds lack, ran in three rounds. After a
  round in which a design fails, the design takes the assumption it lacked or a revised estimator, and the
  adversary runs again. The page of a design lists its rounds, each with the world the design failed in and
  what followed. After the third round nothing stands against 9 of the 13 designs; for 4 a failure is not
  settled yet.
- Standard errors and intervals are not tested.

## The book

Every statement carries its source: its place in the chapter and a short word-for-word quote of at most 25
words. An assumption that the chapter does not state for a design, and that the tests in the worlds showed to
be needed, reads "added based on empirical testing". The code printed in the chapter is not reproduced. The
book remains with its author and publisher.

## The paper wiki that was here before

Until December 2026 this repository served a wiki of identification designs built from the papers of the
[Danish Causal Atlas](https://johanna-einsiedler.github.io/danish-causal-atlas/). It is no longer served, and
its files are not on `main`. They are kept in the history:

- tag `paper-wiki-final`: the wiki as last served, with its data set under `data/` (196 papers, 586 design
  units, 123 sub-designs);
- tag `v0.1.0`: its first release.

To look at it, check out the tag and serve the folder, for example
`git checkout paper-wiki-final && python3 -m http.server`. The licences of the wiki and of its data set are
those stated at each tag.

## Licence

MIT, for the site and for the code shown on it (`LICENSE`).
