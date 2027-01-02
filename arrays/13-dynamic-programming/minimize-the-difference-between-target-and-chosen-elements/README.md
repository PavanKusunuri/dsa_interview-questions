# Minimize the Difference Between Target and Chosen Elements

**Difficulty:** Medium · **Source:** [LeetCode 1981](https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/)

## Problem

Choose one value per row so the sum is closest to the target.

## Example

```text
input:  [[1, 2, 3], [4, 5, 6], [7, 8, 9]], 13
output: 0
```

## Approach

Keep the set of reachable sums as a **bitset**, shifting it by each value of a row.

## Complexity

- Time: O(mn * maxSum / word)
- Space: O(maxSum)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
