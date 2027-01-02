# Maximum XOR With an Element From Array

**Difficulty:** Hard · **Source:** [LeetCode 1707](https://leetcode.com/problems/maximum-xor-with-an-element-from-array/)

## Problem

For each query, the best XOR of `x` with a value not above `m`.

## Example

```text
input:  [0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]
output: [3, 3, 7]
```

## Approach

With the values sorted, each bit of a trie is a **range of the array**: binary search to see whether the preferred branch is usable.

## Complexity

- Time: O((n + 30q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
