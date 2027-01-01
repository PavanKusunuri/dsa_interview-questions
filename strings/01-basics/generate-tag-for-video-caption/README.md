# Make a Hashtag from a Caption

**Difficulty:** Easy · **Source:** [LeetCode 3582](https://leetcode.com/problems/generate-tag-for-video-caption/)

## Problem

Build `#camelCase` from the words, letters only, cut to 100 characters.

## Example

```text
input:  "Leetcode daily streak achieved"
output: "#leetcodeDailyStreakAchieved"
```

## Approach

Lower-case each word, capitalise all but the first, then truncate.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
