# Put Marbles in Bags

**Difficulty:** Hard · **Source:** [LeetCode 2551](https://leetcode.com/problems/put-marbles-in-bags/)

## Problem

Difference between the best and worst score when cutting marbles into `k` bags.

## Example

```text
input:  [1, 3, 5, 1], 2
output: 4
```

## Approach

Only the **pairs beside each cut** matter: sum the largest `k - 1` minus the smallest `k - 1`.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
