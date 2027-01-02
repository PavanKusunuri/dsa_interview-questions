# Number of Unique Flavors After Sharing K Candies

**Difficulty:** Medium · **Source:** [LeetCode 2107](https://leetcode.com/problems/number-of-unique-flavors-after-sharing-k-candies/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Give away exactly `k` consecutive candies. Return the most distinct flavours you can keep.

## Example

```text
input:  [1, 2, 2, 3, 4, 3], 3
output: 3
```

## Approach

Keep counts of what **stays outside the window** as it slides.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
