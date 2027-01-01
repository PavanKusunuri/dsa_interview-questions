# Design a Bitset

**Difficulty:** Medium · **Source:** [LeetCode 2166](https://leetcode.com/problems/design-bitset/)

## Problem

Support fixing, unfixing and flipping all bits, asking whether all or any are set, counting, and printing.

## Example

```text
operations: ["Bitset", "fix", "fix", "flip", "all", "unfix", "flip", "one", "unfix", "count", "to_string"]
arguments:  [[5], [3], [1], [], [], [0], [], [], [0], [], []]
results:    [null, null, null, null, false, null, null, true, null, 2, "01010"]
```

## Approach

Store the bits plus a **flipped flag** and a running count, so `flip` is O(1).

## Complexity

- Time: O(1) per operation; O(n) to print
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
