# Contains Duplicate III

**Difficulty:** Hard · **Source:** [LeetCode 220](https://leetcode.com/problems/contains-duplicate-iii/)

## Problem

Is there a pair within `indexDiff` positions whose values differ by at most `valueDiff`?

## Example

```text
input:  [1, 2, 3, 1], 3, 0
output: true
```

## Approach

Bucket values into widths of `valueDiff + 1` over a sliding window: a partner is in the **same or a neighbouring bucket**.

## Complexity

- Time: O(n)
- Space: O(min(n, indexDiff))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
