# Iterator for Combination

**Difficulty:** Medium · **Source:** [LeetCode 1286](https://leetcode.com/problems/iterator-for-combination/)

## Problem

Iterate over all combinations of a given length from sorted distinct characters, in order.

## Example

```text
operations: ["CombinationIterator", "next", "has_next", "next", "has_next", "next", "has_next"]
arguments:  [["abc", 2], [], [], [], [], [], []]
results:    [null, "ab", true, "ac", true, "bc", false]
```

## Approach

Generate them all once in lexicographic order. For lazy generation, keep the chosen indices and advance the rightmost one that can move.

## Complexity

- Time: O(1) per call after generating
- Space: O(C(n, k) * k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
