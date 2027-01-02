# Path Closest to a Target List of Names

**Difficulty:** Hard · **Source:** [LeetCode 1548](https://leetcode.com/problems/the-most-similar-path-in-a-graph/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find a walk in a road network, as long as `target_path`, whose city names differ from it in the fewest places.

## Example

```text
input:  2, [[0, 1]], ["AAA", "BBB"], ["AAA", "BBB", "AAA"]
output: [0, 1, 0]
```

## Approach

DP over `(step, city)` holds the fewest mismatches so far and the **previous city**, then the walk is traced back from the best end.

## Complexity

- Time: O(L * (n + roads))
- Space: O(L * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
