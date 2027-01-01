# Points Inside the Largest Tag-Unique Square

**Difficulty:** Medium · **Source:** [LeetCode 3143](https://leetcode.com/problems/maximum-points-inside-the-square/)

## Problem

Grow a square centred at the origin while no two points inside share a tag. How many points are inside?

## Example

```text
input:  [[2, 2], [-1, -2], [-4, 4], [-3, 1], [3, -3]], "abdca"
output: 2
```

## Approach

A point joins when the half side reaches `max(|x|, |y|)`. The limit is the smallest **second-closest** distance of any tag; count the tags whose closest point is nearer.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
