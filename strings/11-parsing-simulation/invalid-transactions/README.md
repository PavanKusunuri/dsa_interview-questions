# Invalid Transactions

**Difficulty:** Medium · **Source:** [LeetCode 1169](https://leetcode.com/problems/invalid-transactions/)

## Problem

A transaction `name,time,amount,city` is invalid if the amount exceeds 1000, or the same name transacted in another city within 60 minutes.

## Example

```text
input:  ["alice,20,800,mtv", "alice,50,100,beijing"]
output: ["alice,20,800,mtv", "alice,50,100,beijing"]
```

## Approach

Group by name, then compare each transaction with the others of that name. Sorting by time allows a window if the data is large.

## Complexity

- Time: O(n^2) worst case
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
