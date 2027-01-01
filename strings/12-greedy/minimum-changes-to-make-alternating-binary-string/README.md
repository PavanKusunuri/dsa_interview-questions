# Minimum Changes for an Alternating Binary String

**Difficulty:** Easy · **Source:** [LeetCode 1758](https://leetcode.com/problems/minimum-changes-to-make-alternating-binary-string/)

## Problem

Find the fewest flips to make no two neighbours equal.

## Example

```text
input:  "0100"
output: 1
```

## Approach

Only two targets exist (`0101...` and `1010...`). Count mismatches against one; the other needs `n` minus that.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
