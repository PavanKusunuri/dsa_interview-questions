# Remove K Digits

**Difficulty:** Medium · **Source:** [LeetCode 402](https://leetcode.com/problems/remove-k-digits/)

## Problem

Delete `k` digits from a number string to make it as small as possible.

## Example

```text
input:  "1432219", 3
output: "1219"
```

## Approach

**Monotonic stack.** While the previous digit is bigger than the current one and deletions remain, remove it: an earlier smaller digit matters most. Delete any leftover from the end and strip leading zeros.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
