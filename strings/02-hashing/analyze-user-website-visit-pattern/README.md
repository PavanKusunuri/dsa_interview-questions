# Most Common Three-Page Journey

**Difficulty:** Medium · **Source:** [LeetCode 1152](https://leetcode.com/problems/analyze-user-website-visit-pattern/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Find the sequence of three sites (in visit order) followed by the most users, smallest on ties.

## Example

```text
input:  ["joe", "joe", "joe", "james", "james", "james", "james", "mary", "mary", "mary"], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ["home", "about", "career", "home", "cart", "maps", "home", "home", "about", "career"]
output: ["home", "about", "career"]
```

## Approach

Sort visits by time, group per user, and count each **distinct** triple once per user.

## Complexity

- Time: O(u * v^3)
- Space: O(u * v^3)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
