# Campus Bikes II

**Difficulty:** Medium · **Source:** [LeetCode 1066](https://leetcode.com/problems/campus-bikes-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Give each worker a distinct bike so that the total Manhattan distance is smallest.

## Example

```text
input:  [[0, 0], [2, 1]], [[1, 2], [3, 3]]
output: 6
```

## Approach

**Bitmask DP** over the set of bikes used; the count of bits says which worker is next.

## Complexity

- Time: O(2^B B)
- Space: O(2^B)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
