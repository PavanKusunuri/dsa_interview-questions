# Largest Cut of a Loop of Strings

**Difficulty:** Medium · **Source:** [LeetCode 555](https://leetcode.com/problems/split-concatenated-strings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Strings are joined in a loop in the given order, each optionally reversed. Cut the loop anywhere to get the largest string.

## Example

```text
input:  ["abc", "xyz"]
output: "zyxcba"
```

## Approach

Every string not being cut should use its **larger orientation**. Try both orientations and every cut position for the one that is cut.

## Complexity

- Time: O(n * L * total)
- Space: O(total)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
