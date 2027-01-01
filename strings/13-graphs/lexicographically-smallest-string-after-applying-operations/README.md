# Smallest String by Adding and Rotating

**Difficulty:** Medium · **Source:** [LeetCode 1625](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/)

## Problem

Either add `a` to every odd-indexed digit (mod 10) or rotate right by `b`. Find the smallest reachable string.

## Example

```text
input:  "5525", 9, 2
output: "2050"
```

## Approach

The number of reachable strings is small, so **BFS** over all of them and take the minimum.

## Complexity

- Time: O(n^2 * 100)
- Space: O(n^2 * 100)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
