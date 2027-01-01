# Sender with the Most Words

**Difficulty:** Medium · **Source:** [LeetCode 2284](https://leetcode.com/problems/sender-with-largest-word-count/)

## Problem

Return the sender of the most words; ties go to the lexicographically larger name.

## Example

```text
input:  ["Hello userTwooo", "Hi userThree", "Wonderful day Alice", "Nice day userThree"], ["Alice", "userTwo", "userThree", "Alice"]
output: "Alice"
```

## Approach

Total the words per sender and take the maximum of `(count, name)`.

## Complexity

- Time: O(total length)
- Space: O(senders)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
