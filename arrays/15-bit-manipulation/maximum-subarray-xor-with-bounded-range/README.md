# Maximum Subarray XOR with Bounded Range

**Difficulty:** Hard · **Source:** [LeetCode 3845](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/)

## Problem

Largest XOR of a subarray whose range is at most `k`.

## Example

```text
input:  [5, 4, 5, 6], 2
output: 7
```

## Approach

Slide the window; a **binary trie with deletions** holds the valid prefix XORs.

## Complexity

- Time: O(15n)
- Space: O(15n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
