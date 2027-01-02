# Max Sum of Rectangle No Larger Than K

**Difficulty:** Hard · **Source:** [LeetCode 363](https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/)

## Problem

Largest rectangle sum that does not exceed `k`.

## Example

```text
input:  [[1, 0, 1], [0, -2, 3]], 2
output: 2
```

## Approach

Fix a pair of columns, giving one array of row sums; find the best subarray at most `k` with a **sorted list of prefix sums**.

## Complexity

- Time: O(cols^2 * rows log rows)
- Space: O(rows)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
