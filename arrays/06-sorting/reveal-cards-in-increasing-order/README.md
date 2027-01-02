# Reveal Cards In Increasing Order

**Difficulty:** Medium · **Source:** [LeetCode 950](https://leetcode.com/problems/reveal-cards-in-increasing-order/)

## Problem

Order a deck so that the reveal-and-rotate process shows cards in increasing order.

## Example

```text
input:  [17, 13, 11, 2, 3, 5, 7]
output: [2, 13, 3, 11, 5, 17, 7]
```

## Approach

**Run the process on positions**: a queue of indices tells where each next smallest card goes.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
