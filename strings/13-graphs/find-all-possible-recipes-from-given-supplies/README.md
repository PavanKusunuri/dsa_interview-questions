# Find All Possible Recipes

**Difficulty:** Medium · **Source:** [LeetCode 2115](https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies/)

## Problem

Which recipes can be made, given starting supplies and recipes that may use other recipes?

## Example

```text
input:  ["bread", "sandwich"], [["yeast", "flour"], ["bread", "meat"]], ["yeast", "flour", "meat"]
output: ["bread", "sandwich"]
```

## Approach

**Topological sort:** edges from ingredient to recipe. Start from the supplies; a recipe becomes available when its last missing ingredient does. Recipes in a cycle never do.

## Complexity

- Time: O(total ingredients)
- Space: O(total ingredients)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
