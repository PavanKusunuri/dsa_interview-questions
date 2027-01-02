# Count Almost Equal Pairs II

**Difficulty:** Hard · **Source:** [LeetCode 3267](https://leetcode.com/problems/count-almost-equal-pairs-ii/)

## Problem

Pairs that become equal with at most two digit swaps.

## Example

```text
input:  [1023, 2310, 2130, 213]
output: 4
```

## Approach

Generate every variant within **two swaps** and count earlier numbers among them.

## Complexity

- Time: O(n d^4)
- Space: O(n + d^4)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
