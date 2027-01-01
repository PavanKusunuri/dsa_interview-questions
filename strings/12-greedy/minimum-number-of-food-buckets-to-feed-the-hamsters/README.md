# Fewest Food Buckets for the Hamsters

**Difficulty:** Medium · **Source:** [LeetCode 2086](https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/)

## Problem

Place buckets on empty cells so every hamster `H` has one next to it. Return the minimum, or -1.

## Example

```text
input:  "H..H"
output: 2
```

## Approach

Left to right: reuse a bucket on the left; otherwise prefer the **right** cell, which may serve the next hamster too.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
