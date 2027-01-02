# Choose K Elements With Maximum Sum

**Difficulty:** Medium · **Source:** [LeetCode 3478](https://leetcode.com/problems/choose-k-elements-with-maximum-sum/)

## Problem

For each index, the best sum of `k` partner values among smaller keys.

## Example

```text
input:  [4, 2, 1, 5, 3], [10, 20, 30, 40, 50], 2
output: [80, 30, 0, 80, 50]
```

## Approach

Process keys in increasing order, keeping the **`k` largest values in a min-heap**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
