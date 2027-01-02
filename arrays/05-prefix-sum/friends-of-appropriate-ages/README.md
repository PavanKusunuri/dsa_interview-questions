# Friends Of Appropriate Ages

**Difficulty:** Medium · **Source:** [LeetCode 825](https://leetcode.com/problems/friends-of-appropriate-ages/)

## Problem

Count friend requests allowed by the age rules.

## Example

```text
input:  [16, 16]
output: 2
```

## Approach

Person of age `x` writes to ages in **(x/2 + 7, x]**; count by age with prefix sums.

## Complexity

- Time: O(n + 120)
- Space: O(120)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
