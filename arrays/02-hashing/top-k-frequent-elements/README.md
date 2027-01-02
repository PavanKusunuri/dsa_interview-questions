# Top K Frequent Elements

**Difficulty:** Medium · **Source:** [LeetCode 347](https://leetcode.com/problems/top-k-frequent-elements/)

## Problem

Return the `k` most frequent values.

## Example

```text
input:  [1, 1, 1, 2, 2, 3], 2
output: [1, 2]
```

## Approach

Count, then **bucket by frequency** and read the buckets from high to low, avoiding a sort.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
