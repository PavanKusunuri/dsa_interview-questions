# Removing Stars From a String

**Difficulty:** Medium · **Source:** [LeetCode 2390](https://leetcode.com/problems/removing-stars-from-a-string/)

## Problem

Each `*` deletes itself and the closest remaining character to its left.

## Example

```text
input:  "leet**cod*e"
output: "lecoe"
```

## Approach

A direct stack: push letters, pop on `*`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
