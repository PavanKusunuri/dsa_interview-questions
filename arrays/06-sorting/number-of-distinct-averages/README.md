# Number of Distinct Averages

**Difficulty:** Easy · **Source:** [LeetCode 2465](https://leetcode.com/problems/number-of-distinct-averages/)

## Problem

Distinct averages from repeatedly pairing the smallest with the largest.

## Example

```text
input:  [4, 1, 4, 0, 3, 5]
output: 2
```

## Approach

Sort and pair from both ends, **comparing sums** to avoid fractions.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
