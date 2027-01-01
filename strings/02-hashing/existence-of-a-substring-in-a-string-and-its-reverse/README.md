# Two Letters Present in the Reverse

**Difficulty:** Easy · **Source:** [LeetCode 3083](https://leetcode.com/problems/existence-of-a-substring-in-a-string-and-its-reverse/)

## Problem

Is there a substring of length 2 that also appears in the reversed string?

## Example

```text
input:  "leetcode"
output: true
```

## Approach

Compare every adjacent pair with the reverse.

## Complexity

- Time: O(n^2), n at most 100
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
