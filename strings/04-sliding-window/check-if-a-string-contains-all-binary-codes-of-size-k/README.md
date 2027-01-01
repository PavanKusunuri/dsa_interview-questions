# Contains All Binary Codes of Size K

**Difficulty:** Medium · **Source:** [LeetCode 1461](https://leetcode.com/problems/check-if-a-string-contains-all-binary-codes-of-size-k/)

## Problem

Does `s` contain every binary string of length `k` as a substring?

## Example

```text
input:  "00110110", 2
output: true
```

## Approach

Collect all windows of length `k` in a set and check its size is `2^k`.

## Complexity

- Time: O(n * k)
- Space: O(n * k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
