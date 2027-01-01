# Groups Sharing a K-Letter Prefix

**Difficulty:** Medium · **Source:** [LeetCode 3839](https://leetcode.com/problems/number-of-prefix-connected-groups/)

## Problem

Words are connected when their first `k` letters match. Count groups with at least two words.

## Example

```text
input:  ["apple", "apply", "banana", "bandit"], 2
output: 2
```

## Approach

Count words per prefix, ignoring words shorter than `k`.

## Complexity

- Time: O(n * k)
- Space: O(n * k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
