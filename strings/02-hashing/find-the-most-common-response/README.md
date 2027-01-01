# Most Common Survey Response

**Difficulty:** Medium · **Source:** [LeetCode 3527](https://leetcode.com/problems/find-the-most-common-response/)

## Problem

Remove duplicates within each day, then return the most frequent response (smallest on ties).

## Example

```text
input:  [["good", "ok", "good", "ok"], ["ok", "bad", "good", "ok", "ok"], ["good"], ["bad"]]
output: "good"
```

## Approach

Count one per day using a set, then take the minimum by `(-count, word)`.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
