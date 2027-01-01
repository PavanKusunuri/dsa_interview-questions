# Common Words Occurring Once

**Difficulty:** Easy · **Source:** [LeetCode 2085](https://leetcode.com/problems/count-common-words-with-one-occurrence/)

## Problem

Count the strings that appear exactly once in **both** lists.

## Example

```text
input:  ["leetcode", "is", "amazing", "as", "is"], ["amazing", "leetcode", "is"]
output: 2
```

## Approach

Count each list and intersect the words whose count is 1.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
