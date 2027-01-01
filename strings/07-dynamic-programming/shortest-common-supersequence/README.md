# Shortest Common Supersequence

**Difficulty:** Hard · **Source:** [LeetCode 1092](https://leetcode.com/problems/shortest-common-supersequence/)

## Problem

Return a shortest string that has both inputs as subsequences.

## Example

```text
input:  "abac", "cab"
output: "cabac"
```

## Approach

Build the LCS table, then walk it backwards:
- Characters equal: emit once, move both.
- Otherwise: emit from the side whose table value is larger, and move that one.

Finally emit whatever is left.

## Complexity

- Time: O(n * m)
- Space: O(n * m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
