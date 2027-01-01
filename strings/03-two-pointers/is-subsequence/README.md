# Is Subsequence

**Difficulty:** Easy · **Source:** [LeetCode 392](https://leetcode.com/problems/is-subsequence/)

## Problem

Is `s` a subsequence of `t` (same order, gaps allowed)?

## Example

```text
input:  "abc", "ahbgdc"
output: true
```

## Approach

Greedy: walk through `t` and advance in `s` each time the current character matches.

**Follow-up (many queries against one `t`):** store the sorted positions of each letter of `t` and binary search for the next position.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
