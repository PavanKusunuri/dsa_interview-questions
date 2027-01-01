# Short Encoding of Words

**Difficulty:** Medium · **Source:** [LeetCode 820](https://leetcode.com/problems/short-encoding-of-words/)

## Problem

Encode words into one string with `#` after each stored word; a word that is a suffix of another needs no separate copy. Find the minimum length.

## Example

```text
input:  ["time", "me", "bell"]
output: 10
```

## Approach

Start with the set of words and remove every proper suffix of every word. The survivors each cost `len + 1`.

## Complexity

- Time: O(total characters * L)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
