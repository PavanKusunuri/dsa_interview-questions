# Custom Sort String

**Difficulty:** Medium · **Source:** [LeetCode 791](https://leetcode.com/problems/custom-sort-string/)

## Problem

Rearrange `s` so its letters follow the order given by `order`. Letters not in `order` may go anywhere (here: at the end, in original order).

## Example

```text
input:  "cba", "abcd"
output: "cbad"
```

## Approach

Counting sort: emit the letters of `order` with their counts from `s`, then the rest.

## Complexity

- Time: O(n + m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
