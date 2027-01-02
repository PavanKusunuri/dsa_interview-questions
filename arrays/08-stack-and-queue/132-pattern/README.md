# 132 Pattern

**Difficulty:** Medium · **Source:** [LeetCode 456](https://leetcode.com/problems/132-pattern/)

## Problem

Is there `i < j < k` with `nums[i] < nums[k] < nums[j]`?

## Example

```text
input:  [1, 2, 3, 4]
output: false
```

## Approach

Scan from the right with a **monotonic stack**: popped values are candidates for the middle-sized `nums[k]`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
