# Smallest Integer After K Adjacent Swaps

**Difficulty:** Hard · **Source:** [LeetCode 1505](https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/)

## Problem

With at most `k` swaps of neighbouring digits, make the number as small as possible.

## Example

```text
input:  "4321", 4
output: "1342"
```

## Approach

For each position take the **smallest digit reachable**. Its cost is its current position: original index minus the digits already removed before it, tracked with a Fenwick tree.

## Complexity

- Time: O(10 * n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
