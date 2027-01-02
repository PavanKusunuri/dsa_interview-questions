# Minimum Time to Build Blocks

**Difficulty:** Hard · **Source:** [LeetCode 1199](https://leetcode.com/problems/minimum-time-to-build-blocks/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One worker can build one block (then leaves) or split into two at cost `split`. Return the time to build all blocks.

## Example

```text
input:  [1], 1
output: 1
```

## Approach

Huffman in reverse: repeatedly **merge the two quickest** tasks into one costing `split + the slower`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
