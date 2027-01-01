# Favourite Lists That Are Not Subsets

**Difficulty:** Medium · **Source:** [LeetCode 1452](https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/)

## Problem

Return the indices of people whose company list is not contained in anyone else's. All lists differ.

## Example

```text
input:  [["leetcode", "google", "facebook"], ["google", "microsoft"], ["google", "facebook"], ["google"], ["amazon"]]
output: [0, 1, 4]
```

## Approach

Convert to sets and test every pair.

## Complexity

- Time: O(n^2 * m)
- Space: O(n * m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
