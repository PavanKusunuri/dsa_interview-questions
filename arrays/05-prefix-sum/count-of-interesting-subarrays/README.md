# Count of Interesting Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 2845](https://leetcode.com/problems/count-of-interesting-subarrays/)

## Problem

Count subarrays whose number of matching elements is `k` modulo `modulo`.

## Example

```text
input:  [3, 2, 4], 2, 1
output: 3
```

## Approach

**Prefix counts modulo `modulo`** looked up in a hash map.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
