# Print the Tournament Bracket

**Difficulty:** Medium · **Source:** [LeetCode 544](https://leetcode.com/problems/output-contest-matches/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In each round the strongest remaining team plays the weakest. Write the whole bracket for `n` teams (a power of two).

## Example

```text
input:  4
output: "((1,4),(2,3))"
```

## Approach

Keep a list of match strings and repeatedly **pair the first with the last**.

## Complexity

- Time: O(n log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
