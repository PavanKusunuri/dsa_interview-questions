# IPO

**Difficulty:** Hard · **Source:** [LeetCode 502](https://leetcode.com/problems/ipo/)

## Problem

Do at most `k` projects, each needing some starting capital, to maximise the final capital.

## Example

```text
input:  2, 0, [1, 2, 3], [0, 1, 1]
output: 4
```

## Approach

Repeatedly unlock all affordable projects into a **max-heap of profits** and take the best.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
