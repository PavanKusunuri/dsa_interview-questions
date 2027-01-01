# Divide into Groups of Size K

**Difficulty:** Easy · **Source:** [LeetCode 2138](https://leetcode.com/problems/divide-a-string-into-groups-of-size-k/)

## Problem

Split into blocks of `k`, padding the last one with `fill`.

## Example

```text
input:  "abcdefghi", 3, "x"
output: ["abc", "def", "ghi"]
```

## Approach

Slice every `k` characters and pad.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
