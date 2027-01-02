# Cover an IP Range with CIDR Blocks

**Difficulty:** Medium · **Source:** [LeetCode 751](https://leetcode.com/problems/ip-to-cidr/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Cover exactly `n` addresses starting at `ip` with as few CIDR blocks as possible.

## Example

```text
input:  "255.0.0.7", 10
output: ["255.0.0.7/32", "255.0.0.8/29", "255.0.0.16/32"]
```

## Approach

At each start take the **largest power-of-two block** that both begins on its own boundary and does not overshoot.

## Complexity

- Time: O(32 * blocks)
- Space: O(blocks)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
