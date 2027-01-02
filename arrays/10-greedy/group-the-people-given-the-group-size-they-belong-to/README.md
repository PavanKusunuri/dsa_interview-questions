# Group the People Given the Group Size They Belong To

**Difficulty:** Medium · **Source:** [LeetCode 1282](https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/)

## Problem

Partition people into groups of the sizes each one asks for.

## Example

```text
input:  [3, 3, 3, 3, 3, 1, 3]
output: [[5], [0, 1, 2], [3, 4, 6]]
```

## Approach

Collect people by requested size and **emit a group as soon as it is full**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
