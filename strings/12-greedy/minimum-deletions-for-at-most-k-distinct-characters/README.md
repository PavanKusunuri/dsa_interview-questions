# Delete Down to K Distinct Letters

**Difficulty:** Easy · **Source:** [LeetCode 3545](https://leetcode.com/problems/minimum-deletions-for-at-most-k-distinct-characters/)

## Problem

Delete the fewest characters so at most `k` distinct letters remain.

## Example

```text
input:  "abc", 2
output: 1
```

## Approach

Remove the rarest letters entirely.

## Complexity

- Time: O(n + 26 log 26)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
