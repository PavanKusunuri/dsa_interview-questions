# Group Shifted Strings

**Difficulty:** Medium · **Source:** [LeetCode 249](https://leetcode.com/problems/group-shifted-strings/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Shifting moves every letter forward by the same amount (`abc` to `bcd`, `z` wraps to `a`). Group words that belong to the same shift family.

## Example

```text
input:  ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"]
output: [["acef"], ["a", "z"], ["abc", "bcd", "xyz"], ["az", "ba"]]
```

## Approach

The gaps between neighbouring letters (mod 26) do not change under shifting. Use them as the group key.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
