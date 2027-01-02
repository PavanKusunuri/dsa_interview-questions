# Maximum Equal Adjacent Pairs After at Most One Replacement

**Difficulty:** Medium · **Source:** [LeetCode 4066](https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/)

## Problem

Most equal neighbours after renaming one value to another.

## Example

```text
input:  [1, 2, 3, 2]
output: 2
```

## Approach

Add the **most frequent unequal neighbour pair** to the existing equal pairs.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
