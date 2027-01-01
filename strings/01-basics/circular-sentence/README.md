# Is the Sentence Circular?

**Difficulty:** Easy · **Source:** [LeetCode 2490](https://leetcode.com/problems/circular-sentence/)

## Problem

Each word must start with the last letter of the previous one, including first after last.

## Example

```text
input:  "leetcode exercises sound delightful"
output: true
```

## Approach

Compare the letters around every space, and the two ends.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
