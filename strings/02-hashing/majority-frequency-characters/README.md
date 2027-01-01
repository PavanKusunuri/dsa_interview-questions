# Largest Frequency Group

**Difficulty:** Easy · **Source:** [LeetCode 3692](https://leetcode.com/problems/majority-frequency-characters/)

## Problem

Group letters by how often they occur. Return the biggest group, preferring the higher frequency on ties (sorted here).

## Example

```text
input:  "aaabbbccdddde"
output: "ab"
```

## Approach

Count, group by count, and take the maximum of `(group size, frequency)`.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
