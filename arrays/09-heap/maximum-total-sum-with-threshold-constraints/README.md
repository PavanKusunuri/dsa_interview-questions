# Maximum Total Sum with Threshold Constraints

**Difficulty:** Medium · **Source:** [LeetCode 3763](https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

At step 1, 2, 3, ... pick one unused element whose threshold is at most the step. Stop when none qualifies. Return the best total.

## Example

```text
input:  [1, 10, 4, 2, 1, 6], [5, 1, 5, 5, 2, 2]
output: 17
```

## Approach

Unlock elements by threshold and always take the **largest available**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
