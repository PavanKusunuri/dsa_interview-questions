# Rank Features by Responses Mentioning Them

**Difficulty:** Medium · **Source:** [LeetCode 1772](https://leetcode.com/problems/sort-features-by-popularity/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A feature's popularity is the number of responses containing it. Sort by popularity, keeping the original order on ties.

## Example

```text
input:  ["cooler", "lock", "touch"], ["i like cooler cooler", "lock touch cool", "locker like touch"]
output: ["touch", "cooler", "lock"]
```

## Approach

Count each response **once** per word, then use a stable sort.

## Complexity

- Time: O(total length + f log f)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
