# Random Pick with Weight

**Difficulty:** Medium · **Source:** [LeetCode 528](https://leetcode.com/problems/random-pick-with-weight/)

## Problem

Pick an index with probability proportional to its weight.

## Example

```text
operations: ["Solution", "pick_index", "pick_index"]
arguments:  [[[5]], [], []]
results:    [null, 0, 0]
```

## Approach

**Binary search a random number** in the running totals of the weights.

## Complexity

- Time: O(log n) per pick
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
