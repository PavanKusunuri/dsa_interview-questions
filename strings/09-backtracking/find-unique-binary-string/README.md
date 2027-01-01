# Find Unique Binary String

**Difficulty:** Medium · **Source:** [LeetCode 1980](https://leetcode.com/problems/find-unique-binary-string/)

## Problem

Given `n` distinct binary strings of length `n`, return one of length `n` that is not among them.

## Example

```text
input:  ["01", "10"]
output: "11"   (other answers are also valid)
```

## Approach

**Cantor's diagonal:** flip the `i`-th bit of the `i`-th string. The result differs from every input in at least one position.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
