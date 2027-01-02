# Read N Characters Given read4 (Multiple Calls)

**Difficulty:** Hard · **Source:** [LeetCode 158](https://leetcode.com/problems/read-n-characters-given-read4-ii-call-multiple-times/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

You only have `read4()`, which returns up to 4 characters. Implement `read(n)`, callable repeatedly.

## Example

```text
operations: ["FileReader", "read", "read", "read", "read"]
arguments:  [["abcdefghij"], [1], [5], [10], [3]]
results:    [null, "a", "bcdef", "ghij", ""]
```

## Approach

The catch is **leftovers**: `read4` may return more than you need. Keep a buffer and a position across calls, and refill only when it is used up.

## Complexity

- Time: O(n) per call
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
