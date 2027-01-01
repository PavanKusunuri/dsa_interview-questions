# Can Make Palindrome from Substring

**Difficulty:** Medium · **Source:** [LeetCode 1177](https://leetcode.com/problems/can-make-palindrome-from-substring/)

## Problem

For each query `[left, right, k]`: after reordering that substring and replacing at most `k` letters, can it be a palindrome?

## Example

```text
input:  "abcda", [[3, 3, 0], [1, 2, 0], [0, 3, 1], [0, 3, 2], [0, 4, 1]]
output: [true, false, false, true, true]
```

## Approach

Only letter **parities** matter. Keep a prefix XOR of 26-bit masks; the XOR of two prefixes gives the odd-count letters of a range. `odd // 2` replacements are needed.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
