# Test score bounds for unfinished rounds

Use a separate value for a pending round so a score preview can show both the locked total and the possible final range. This independent JavaScript example takes signed scores and `null` slots. It adds the locked scores, then uses the per-round limits to calculate two final-score bounds.

With seven open slots and per-round limits of −3 and +10, the bounds are −21 and +70. If a pending slot resolves to −3, the lower bound stays the same while the upper bound falls by 13. Once every result is locked, both bounds equal the final score, including a negative result.

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test score-bounds.test.mjs
```

The fixtures use synthetic outcomes. They check the initial bounds, a locked loss, a negative final score and validation for malformed outcomes.

## Source context

The score planner and scoring explanation in the independently implemented Cliffle archive edition provide the seven-round example. The original Cliffle is credited to kfudaman. [Score planner](https://clifflegame.org/score-planner/) · [Scoring rules](https://clifflegame.org/scoring/)
