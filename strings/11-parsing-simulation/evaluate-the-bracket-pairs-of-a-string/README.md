# Evaluate the Bracket Pairs of a String

**Difficulty:** Medium · **Source:** [LeetCode 1807](https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/)

## Problem

Replace every `(key)` with its value from a list of pairs, or `?` if unknown.

## Example

```text
input:  "(name)is(age)yearsold", [["name", "bob"], ["age", "two"]]
output: "bobistwoyearsold"
```

## Approach

Load the pairs into a map and substitute in one pass.

## Complexity

- Time: O(n + k)
- Space: O(n + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
