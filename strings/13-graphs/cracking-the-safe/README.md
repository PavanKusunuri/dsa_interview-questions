# Cracking the Safe

**Difficulty:** Hard · **Source:** [LeetCode 753](https://leetcode.com/problems/cracking-the-safe/)

## Problem

Find a shortest string containing every length-`n` code over digits `0..k-1`.

## Example

```text
input:  1, 2
output: "10"   (other answers are also valid)
```

## Approach

A **de Bruijn sequence**: nodes are the last `n-1` digits and each code is an edge. An Eulerian circuit uses every edge once; find it with DFS.

## Complexity

- Time: O(k^n)
- Space: O(k^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
