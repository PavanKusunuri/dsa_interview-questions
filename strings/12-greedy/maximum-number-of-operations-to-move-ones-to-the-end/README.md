# Most Moves Pushing Ones Right

**Difficulty:** Medium · **Source:** [LeetCode 3228](https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/)

## Problem

A `1` followed by `0` may slide right until the next `1`. Maximise the number of moves.

## Example

```text
input:  "1001101"
output: 4
```

## Approach

Move the leftmost ones first. Each **group of zeros** is crossed by every `1` before it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
