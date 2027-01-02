# Next Closest Time

**Difficulty:** Medium · **Source:** [LeetCode 681](https://leetcode.com/problems/next-closest-time/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the next time (possibly tomorrow) that uses only the digits of the given `HH:MM`.

## Example

```text
input:  "19:34"
output: "19:39"
```

## Approach

Step forward minute by minute until all digits are allowed. At most 1440 steps.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
