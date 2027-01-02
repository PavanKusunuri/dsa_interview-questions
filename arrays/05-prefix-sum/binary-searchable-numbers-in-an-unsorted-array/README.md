# Binary Searchable Numbers in an Unsorted Array

**Difficulty:** Medium · **Source:** [LeetCode 1966](https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A random-pivot search finds a value if nothing before it is larger and nothing after it is smaller. Count the guaranteed-findable values.

## Example

```text
input:  [7]
output: 1
```

## Approach

Compare each element with the **prefix maximum and suffix minimum**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
