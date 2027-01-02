# Find Time Required to Eliminate Bacterial Strains

**Difficulty:** Hard · **Source:** [LeetCode 3506](https://leetcode.com/problems/find-time-required-to-eliminate-bacterial-strains/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

One cell must eliminate every strain: a cell may split in two (`split_time`) or eliminate one strain and be used up. Return the shortest total time.

## Example

```text
input:  [10, 4, 5], 2
output: 12
```

## Approach

Reverse the splitting, **Huffman style**: merge the two quickest into one task taking `slower + split_time`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
