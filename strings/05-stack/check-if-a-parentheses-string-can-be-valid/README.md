# Can a Parentheses String Be Valid

**Difficulty:** Medium · **Source:** [LeetCode 2116](https://leetcode.com/problems/check-if-a-parentheses-string-can-be-valid/)

## Problem

Positions where `locked` is `0` may be changed to either bracket. Can the string be made valid?

## Example

```text
input:  "))()))", "010100"
output: true
```

## Approach

Unlocked characters are wildcards (but not empty), so track the range of possible open counts as in Valid Parenthesis String. The length must be even.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
