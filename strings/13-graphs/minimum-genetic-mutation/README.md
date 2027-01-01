# Minimum Genetic Mutation

**Difficulty:** Medium · **Source:** [LeetCode 433](https://leetcode.com/problems/minimum-genetic-mutation/)

## Problem

Mutate one of `A C G T` at a time, each result being in the bank. Return the fewest mutations, or -1.

## Example

```text
input:  "AACCGGTT", "AACCGGTA", ["AACCGGTA"]
output: 1
```

## Approach

Word Ladder with a four-letter alphabet: BFS.

## Complexity

- Time: O(b * L * 4 * L)
- Space: O(b * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
