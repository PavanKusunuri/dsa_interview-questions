# Delete Characters to Make a Fancy String

**Difficulty:** Easy · **Source:** [LeetCode 1957](https://leetcode.com/problems/delete-characters-to-make-fancy-string/)

## Problem

Delete the fewest characters so that no three consecutive ones are equal.

## Example

```text
input:  "leeetcode"
output: "leetcode"
```

## Approach

Append a character only if the last two kept are not both the same as it.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
