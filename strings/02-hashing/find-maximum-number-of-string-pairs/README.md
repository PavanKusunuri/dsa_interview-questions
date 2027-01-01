# Maximum Number of Reversed Pairs

**Difficulty:** Easy · **Source:** [LeetCode 2744](https://leetcode.com/problems/find-maximum-number-of-string-pairs/)

## Problem

Words are distinct. Count pairs where one is the reverse of the other.

## Example

```text
input:  ["cd", "ac", "dc", "ca", "zz"]
output: 2
```

## Approach

For each word, check whether its reverse was already seen.

## Complexity

- Time: O(n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
