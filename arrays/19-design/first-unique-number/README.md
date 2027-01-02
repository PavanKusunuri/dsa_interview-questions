# First Unique Number

**Difficulty:** Medium · **Source:** [LeetCode 1429](https://leetcode.com/problems/first-unique-number/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Design a queue that reports the first value appearing exactly once (`show_first_unique()`, or `-1`) and accepts `add(value)`.

## Example

```text
operations: ["FirstUnique", "show_first_unique", "add", "show_first_unique", "add", "show_first_unique", "add", "show_first_unique"]
arguments:  [[[2, 3, 5]], [], [5], [], [2], [], [3], []]
results:    [null, 2, null, 2, null, 3, null, -1]
```

## Approach

Count values and **drop repeated ones from the queue front** lazily.

## Complexity

- Time: O(1) amortised
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
