# Maximum Good Subtree Score

**Difficulty:** Hard · **Source:** [LeetCode 3575](https://leetcode.com/problems/maximum-good-subtree-score/)

## Problem

Sum over all subtrees of the best set of values with no repeated digit.

## Example

```text
input:  [2, 3], [-1, 0]
output: 8
```

## Approach

**Digit-mask knapsack** merged small into large: reuse the biggest child's table and insert the rest.

## Complexity

- Time: O(2^10 n log n)
- Space: O(2^10 n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
