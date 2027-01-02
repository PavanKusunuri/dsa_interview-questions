# Find the Town Judge

**Difficulty:** Easy · **Source:** [LeetCode 997](https://leetcode.com/problems/find-the-town-judge/)

## Problem

Find the person trusted by everyone else who trusts nobody.

## Example

```text
input:  2, [[1, 2]]
output: 2
```

## Approach

Count **trust received minus trust given**; only the judge reaches `n - 1`.

## Complexity

- Time: O(n + t)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
