# Maximum Vowels in a Substring of Length K

**Difficulty:** Medium · **Source:** [LeetCode 1456](https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/)

## Problem

Find the maximum number of vowels in any substring of length `k`.

## Example

```text
input:  "abciiidef", 3
output: 3
```

## Approach

Fixed-size window: add the entering character, subtract the leaving one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
