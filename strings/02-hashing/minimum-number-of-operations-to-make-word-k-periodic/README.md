# Make a Word K-Periodic

**Difficulty:** Medium · **Source:** [LeetCode 3137](https://leetcode.com/problems/minimum-number-of-operations-to-make-word-k-periodic/)

## Problem

Copy one length-`k` block (at a multiple of `k`) over another until all blocks match.

## Example

```text
input:  "leetcodeleet", 4
output: 1
```

## Approach

Keep the **most common block** and overwrite the rest.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
