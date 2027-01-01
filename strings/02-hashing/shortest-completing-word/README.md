# Shortest Completing Word

**Difficulty:** Easy · **Source:** [LeetCode 748](https://leetcode.com/problems/shortest-completing-word/)

## Problem

Find the shortest word containing all letters (with multiplicity) of a licence plate, earliest on ties.

## Example

```text
input:  "1s3 PSt", ["step", "steps", "stripe", "stepple"]
output: "steps"
```

## Approach

Count the plate's letters, ignoring case and non-letters, and take the shortest word that covers the counts.

## Complexity

- Time: O(total characters)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
