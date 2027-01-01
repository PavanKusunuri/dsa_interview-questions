# Can One Permutation Break the Other?

**Difficulty:** Medium · **Source:** [LeetCode 1433](https://leetcode.com/problems/check-if-a-string-can-break-another-string/)

## Problem

Is there a permutation of one string that is greater or equal at every position than a permutation of the other?

## Example

```text
input:  "abc", "xya"
output: true
```

## Approach

Sort both; one must dominate the other position by position.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
