# Beautiful Indices II

**Difficulty:** Hard · **Source:** [LeetCode 3008](https://leetcode.com/problems/find-beautiful-indices-in-the-given-array-ii/)

## Problem

The same question with very long text and patterns.

## Example

```text
input:  "isawsquirrelnearmysquirrelhouseohmy", "my", "squirrel", 15
output: [16, 33]
```

## Approach

Find occurrences with **KMP**, then move one pointer through the occurrences of `b` as the positions of `a` increase.

## Complexity

- Time: O(n + |a| + |b|)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
