# Subdomain Visit Count

**Difficulty:** Medium · **Source:** [LeetCode 811](https://leetcode.com/problems/subdomain-visit-count/)

## Problem

Each entry is `"count domain"`. Visiting a domain also visits all of its parent domains. Report the totals.

## Example

```text
input:  ["9001 discuss.leetcode.com"]
output: ["9001 leetcode.com", "9001 discuss.leetcode.com", "9001 com"]
```

## Approach

Split the domain on dots and add the count to every suffix.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
