# Shortest Uncommon Substring

**Difficulty:** Medium · **Source:** [LeetCode 3076](https://leetcode.com/problems/shortest-uncommon-substring-in-an-array/)

## Problem

For each string find its shortest (then smallest) substring that appears in no other string.

## Example

```text
input:  ["cab", "ad", "bad", "c"]
output: ["ab", "", "ba", ""]
```

## Approach

Try lengths in increasing order and check each candidate against the others.

## Complexity

- Time: O(n^2 * L^4) in the worst case, small limits
- Space: O(L^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
