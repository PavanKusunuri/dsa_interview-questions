# Is b Repeated inside a Repeated

**Difficulty:** Hard · **Source:** [LeetCode 4105](https://leetcode.com/problems/repeated-string-match-ii/)

## Problem

Is `b` repeated `y` times a substring of `a` repeated `x` times? Both counts can be a billion.

## Example

```text
input:  "ab", "abab", 2, 1
output: true
```

## Approach

Only search for a **short** number of copies of `b`, long enough to cover `|a| + |b|`. If that occurs, both periods force the match to continue for ever (Fine and Wilf), so what is left is to check that `y` copies still **fit** from the first offset.

## Complexity

- Time: O((|a| + |b|)^2) with the built-in search
- Space: O(|a| + |b|)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
