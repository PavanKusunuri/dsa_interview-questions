# Word Subsets

**Difficulty:** Medium · **Source:** [LeetCode 916](https://leetcode.com/problems/word-subsets/)

## Problem

Return the words of the first list that contain every word of the second (with multiplicity).

## Example

```text
input:  ["amazon", "apple", "facebook", "google", "leetcode"], ["e", "o"]
output: ["facebook", "google", "leetcode"]
```

## Approach

Merge the second list into **one requirement**: the maximum count needed of each letter. Then check each word once.

## Complexity

- Time: O(total characters)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
