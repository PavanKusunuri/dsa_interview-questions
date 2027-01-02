# Iterate a Compressed String

**Difficulty:** Easy · **Source:** [LeetCode 604](https://leetcode.com/problems/design-compressed-string-iterator/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Read characters one at a time from a string such as `L1e2t1`. Return a space once it is used up.

## Example

```text
operations: ["StringIterator", "next", "next", "next", "next", "next", "next", "has_next", "next", "has_next"]
arguments:  [["L1e2t1C1o1d1e1"], [], [], [], [], [], [], [], [], []]
results:    [null, "L", "e", "e", "t", "C", "o", true, "d", true]
```

## Approach

Keep the current letter and how many copies remain; **parse the next block only when needed**.

## Complexity

- Time: O(1) amortised
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
