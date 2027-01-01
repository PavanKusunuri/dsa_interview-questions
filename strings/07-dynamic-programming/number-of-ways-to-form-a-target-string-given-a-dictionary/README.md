# Ways to Form a Target from a Dictionary

**Difficulty:** Hard · **Source:** [LeetCode 1639](https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/)

## Problem

Build `target` left to right; each letter comes from a column of any word, and columns used must strictly increase. Count the ways, modulo 1e9+7.

## Example

```text
input:  ["acca", "bbbb", "caca"], "aba"
output: 6
```

## Approach

Only the **count of each letter per column** matters. Process columns one by one: `ways[j] += ways[j-1] * count[column][target[j-1]]`, updating `j` downward.

## Complexity

- Time: O(L * (n + T))
- Space: O(T)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
