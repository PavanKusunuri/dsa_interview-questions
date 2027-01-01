# Number of Wonderful Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1915](https://leetcode.com/problems/number-of-wonderful-substrings/)

## Problem

Letters are `a`-`j`. Count substrings in which at most one letter occurs an odd number of times.

## Example

```text
input:  "aba"
output: 4
```

## Approach

Prefix **parity masks**. A substring qualifies if the two prefix masks are equal or differ in exactly one bit, so look up 11 masks at each step.

## Complexity

- Time: O(10 * n)
- Space: O(1024)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
