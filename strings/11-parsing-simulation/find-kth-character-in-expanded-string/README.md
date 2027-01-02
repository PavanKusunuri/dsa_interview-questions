# K-th Character after Expanding Words

**Difficulty:** Medium · **Source:** [LeetCode 3744](https://leetcode.com/problems/find-kth-character-in-expanded-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In every word, the `j`-th letter is written `j` times. Return the character at index `k`, counting the spaces.

## Example

```text
input:  "hello world", 0
output: "h"
```

## Approach

A word of length `L` expands to `L (L + 1) / 2`. **Skip whole words**, then walk inside the right one.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
