# Rabbits in Forest

**Difficulty:** Medium · **Source:** [LeetCode 781](https://leetcode.com/problems/rabbits-in-forest/)

## Problem

Fewest rabbits consistent with answers of the form "k others share my colour".

## Example

```text
input:  [1, 1, 2]
output: 5
```

## Approach

Answers of `k` fill groups of `k + 1`; **round each count up** to whole groups.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
