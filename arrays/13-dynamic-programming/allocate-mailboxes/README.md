# Allocate Mailboxes

**Difficulty:** Hard · **Source:** [LeetCode 1478](https://leetcode.com/problems/allocate-mailboxes/)

## Problem

Place `k` mailboxes to minimise the total distance from houses to their nearest one.

## Example

```text
input:  [1, 4, 8, 10, 20], 3
output: 5
```

## Approach

After sorting, each mailbox serves a contiguous block and sits at its **median**. DP over blocks.

## Complexity

- Time: O(n^2 (n + k))
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
