# Do Two Events Overlap?

**Difficulty:** Easy · **Source:** [LeetCode 2446](https://leetcode.com/problems/determine-if-two-events-have-conflict/)

## Problem

Each event is `[start, end]` in `HH:MM`, inclusive. Do they share a minute?

## Example

```text
input:  ["01:15", "02:00"], ["02:00", "03:00"]
output: true
```

## Approach

Zero-padded times compare correctly as text.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
