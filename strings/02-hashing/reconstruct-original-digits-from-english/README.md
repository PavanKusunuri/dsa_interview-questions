# Reconstruct Original Digits from English

**Difficulty:** Medium · **Source:** [LeetCode 423](https://leetcode.com/problems/reconstruct-original-digits-from-english/)

## Problem

Letters of English digit words are shuffled together. Return the digits in ascending order.

## Example

```text
input:  "owoztneoer"
output: "012"
```

## Approach

Some letters are unique to one word (`z` zero, `w` two, `u` four, `x` six, `g` eight). After removing those, the rest become unique in turn (`h` three, `f` five, `s` seven, then `o` one, `i` nine).

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
