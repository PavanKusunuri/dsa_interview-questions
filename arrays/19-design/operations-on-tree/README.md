# Operations on Tree

**Difficulty:** Medium · **Source:** [LeetCode 1993](https://leetcode.com/problems/operations-on-tree/)

## Problem

Lock, unlock and upgrade nodes of a tree.

## Example

```text
operations: ["LockingTree", "lock", "unlock", "unlock", "lock", "upgrade", "lock"]
arguments:  [[[-1, 0, 0, 1, 1, 2, 2]], [2, 2], [2, 3], [2, 2], [4, 5], [0, 1], [0, 1]]
results:    [null, true, false, true, true, true, false]
```

## Approach

Store the holder per node. Upgrade **walks up** for locked ancestors and **down** for locked descendants.

## Complexity

- Time: O(1) lock and unlock, O(n) upgrade
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
