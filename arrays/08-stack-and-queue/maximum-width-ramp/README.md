# Maximum Width Ramp

**Difficulty:** Medium · **Source:** [LeetCode 962](https://leetcode.com/problems/maximum-width-ramp/)

## Problem

Largest `j - i` with `nums[i] <= nums[j]`.

## Example

```text
input:  [6, 0, 8, 2, 1, 5]
output: 4
```

## Approach

Stack the **decreasing prefix minima** as left ends, then scan right ends from the back, popping every match.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
