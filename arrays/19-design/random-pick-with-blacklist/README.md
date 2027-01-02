# Random Pick with Blacklist

**Difficulty:** Hard · **Source:** [LeetCode 710](https://leetcode.com/problems/random-pick-with-blacklist/)

## Problem

Pick a uniform random integer in `[0, n)` that is not blacklisted, with one random call.

## Example

```text
operations: ["Solution", "pick", "pick", "pick"]
arguments:  [[4, [0, 1, 3]], [], [], []]
results:    [null, 2, 2, 2]
```

## Approach

Draw from `[0, n - len)` and **remap** each blacklisted value in that range to an allowed value above it.

## Complexity

- Time: O(b) setup, O(1) per pick
- Space: O(b)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
