# Maximum Number of Balloons

**Difficulty:** Easy · **Source:** [LeetCode 1189](https://leetcode.com/problems/maximum-number-of-balloons/)

## Problem

How many times can the word `balloon` be spelled from the letters of `text`, using each letter once?

## Example

```text
input:  "nlaebolko"
output: 1
```

## Approach

For each needed letter, `available // required` limits the answer. Take the minimum.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
