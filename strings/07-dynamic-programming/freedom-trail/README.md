# Freedom Trail

**Difficulty:** Hard · **Source:** [LeetCode 514](https://leetcode.com/problems/freedom-trail/)

## Problem

A circular dial starts at index 0. Rotate it (1 step each way) and press (1 step) to spell `key`. Find the minimum steps.

## Example

```text
input:  "godding", "gd"
output: 4
```

## Approach

DP over dial positions. `cost[p]` = cheapest way to have typed the prefix with position `p` at the top. For the next letter, try every matching position from every previous one, using circular distance.

## Complexity

- Time: O(k * r^2)
- Space: O(r)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
