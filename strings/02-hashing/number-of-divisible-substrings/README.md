# Substrings Whose Letter Values Divide Evenly

**Difficulty:** Medium · **Source:** [LeetCode 2950](https://leetcode.com/problems/number-of-divisible-substrings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Letters map to 1..9 (`ab`=1, `cde`=2, `fgh`=3, ...). Count substrings whose value sum is divisible by their length.

## Example

```text
input:  "asdf"
output: 6
```

## Approach

Check every substring with a running sum.

## Complexity

- Time: O(n^2)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
