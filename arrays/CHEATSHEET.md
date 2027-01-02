# Array pattern cheat sheet

Most array questions are one of about a dozen patterns. Find the pattern first, then adapt the template.

## 1. Which pattern is it?

| The question says | Think of | Start with |
|---|---|---|
| "pair with sum", "seen before", "duplicates", "how many times" | Hash map or set | [Two Sum](02-hashing/two-sum/README.md) |
| sorted array, "pair or triple", "in place", "partition" | Two pointers | [3Sum](03-two-pointers/3sum/README.md) |
| "longest / shortest / count of **subarrays** such that...", values are non-negative | Sliding window | [Minimum Size Subarray Sum](04-sliding-window/minimum-size-subarray-sum/README.md) |
| "subarray sum equals / divisible by k", negative values allowed | Prefix sum + hash map | [Subarray Sum Equals K](05-prefix-sum/subarray-sum-equals-k/README.md) |
| "add to every element in a range", many times | Difference array | [Range Addition](05-prefix-sum/range-addition/README.md) |
| "best contiguous sum or product" | Running DP (Kadane) | [Maximum Subarray](13-dynamic-programming/maximum-subarray/README.md) |
| "sorted", "rotated", "find the boundary" | Binary search | [Search in Rotated Sorted Array](07-binary-search/search-in-rotated-sorted-array/README.md) |
| "**minimise the maximum**", "smallest value that still works" | Binary search on the answer | [Koko Eating Bananas](07-binary-search/koko-eating-bananas/README.md) |
| "next greater / smaller", "how far can this element reach" | Monotonic stack | [Daily Temperatures](08-stack-and-queue/daily-temperatures/README.md) |
| "maximum of every window" | Monotonic deque | [Sliding Window Maximum](08-stack-and-queue/sliding-window-maximum/README.md) |
| "k largest / smallest", "always take the best next" | Heap | [Kth Largest Element](09-heap/kth-largest-element-in-an-array/README.md) |
| "meetings", "ranges", "overlap" | Sort intervals, sweep | [Merge Intervals](11-intervals/merge-intervals/README.md) |
| "values are 1..n", "O(1) extra space" | Put each value at its index | [First Missing Positive](02-hashing/first-missing-positive/README.md) |
| "grid", "islands", "shortest path in a maze" | BFS / DFS | [Number of Islands](17-graphs/number-of-islands/README.md) |
| "connect", "same group", edges arriving one by one | Union-find | [Minimize Hamming Distance After Swaps](17-graphs/minimize-hamming-distance-after-swap-operations/README.md) |
| "number of ways", "fewest / most", choices that affect later ones | Dynamic programming | [Coin Change](13-dynamic-programming/coin-change/README.md) |
| "return **all** ways" | Backtracking | [Subsets](14-backtracking/subsets/README.md) |
| "appears once", "pairs cancel out" | XOR | [Single Number](15-bit-manipulation/single-number/README.md) |

Input size also narrows it down:

| Length n | Usually intended |
|---|---|
| up to about 10 | every ordering, O(n!) |
| up to about 20 | every subset (backtracking, bitmask) |
| up to about 40 | split in half and meet in the middle |
| up to about 500 | O(n^3) |
| up to about 5,000 | O(n^2) |
| 100,000 and above | O(n) or O(n log n) |

## 2. Templates

### Hash map of what you have seen

```python
def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []
```

```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
  return [];
}
```

### Two pointers: from both ends of a sorted array

```python
def pair_in_sorted(nums: list[int], target: int) -> list[int]:
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
    return []
```

```js
function pairInSorted(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const total = nums[left] + nums[right];
    if (total === target) return [left, right];
    if (total < target) left++;
    else right--;
  }
  return [];
}
```

### Two pointers: read and write

Keep what you want at the front, in place. Example: remove duplicates from a sorted array.

```python
def dedupe(nums: list[int]) -> int:
    write = 0
    for x in nums:
        if not write or x != nums[write - 1]:
            nums[write] = x
            write += 1
    return write
```

```js
function dedupe(nums) {
  let write = 0;
  for (const x of nums) {
    if (!write || x !== nums[write - 1]) nums[write++] = x;
  }
  return write;
}
```

### Sliding window: shortest valid window

Grow on the right; shrink on the left while the window is still valid. Needs non-negative values.

```python
def shortest_with_sum(nums: list[int], target: int) -> int:
    left, total, best = 0, 0, len(nums) + 1
    for right, x in enumerate(nums):
        total += x
        while left <= right and total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return best if best <= len(nums) else 0
```

```js
function shortestWithSum(nums, target) {
  let left = 0;
  let total = 0;
  let best = nums.length + 1;
  for (let right = 0; right < nums.length; right++) {
    total += nums[right];
    while (left <= right && total >= target) {
      best = Math.min(best, right - left + 1);
      total -= nums[left++];
    }
  }
  return best <= nums.length ? best : 0;
}
```

- **Longest valid window:** shrink while the window is *invalid*, then record the length.
- **Exactly k:** `atMost(k) - atMost(k - 1)`, where `atMost` adds `right - left + 1` at each step.

### Prefix sum + hash map

A subarray sums to `k` when two prefix sums differ by `k`. Works with negative values.

```python
from collections import defaultdict

def count_with_sum(nums: list[int], k: int) -> int:
    seen = defaultdict(int)
    seen[0] = 1
    total = answer = 0
    for x in nums:
        total += x
        answer += seen[total - k]
        seen[total] += 1
    return answer
```

```js
function countWithSum(nums, k) {
  const seen = new Map([[0, 1]]);
  let total = 0;
  let answer = 0;
  for (const x of nums) {
    total += x;
    answer += seen.get(total - k) ?? 0;
    seen.set(total, (seen.get(total) ?? 0) + 1);
  }
  return answer;
}
```

### Difference array

Each update is O(1); one pass at the end builds the result.

```python
def apply_updates(n: int, updates: list[list[int]]) -> list[int]:
    diff = [0] * (n + 1)
    for left, right, value in updates:
        diff[left] += value
        diff[right + 1] -= value
    for i in range(1, n):
        diff[i] += diff[i - 1]
    return diff[:n]
```

```js
function applyUpdates(n, updates) {
  const diff = new Array(n + 1).fill(0);
  for (const [left, right, value] of updates) {
    diff[left] += value;
    diff[right + 1] -= value;
  }
  for (let i = 1; i < n; i++) diff[i] += diff[i - 1];
  return diff.slice(0, n);
}
```

### Kadane: best subarray ending here

```python
def max_subarray(nums: list[int]) -> int:
    best = here = nums[0]
    for x in nums[1:]:
        here = max(x, here + x)
        best = max(best, here)
    return best
```

```js
function maxSubarray(nums) {
  let best = nums[0];
  let here = nums[0];
  for (let i = 1; i < nums.length; i++) {
    here = Math.max(nums[i], here + nums[i]);
    best = Math.max(best, here);
  }
  return best;
}
```

### Binary search: first position that is big enough

```python
def lower_bound(nums: list[int], target: int) -> int:
    low, high = 0, len(nums)
    while low < high:
        mid = (low + high) // 2
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid
    return low
```

```js
function lowerBound(nums, target) {
  let low = 0;
  let high = nums.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (nums[mid] < target) low = mid + 1;
    else high = mid;
  }
  return low;
}
```

### Binary search on the answer

Use it when "does `x` work?" is easy to check and, once true, stays true. Example: slowest eating speed that finishes in `hours`.

```python
def min_speed(piles: list[int], hours: int) -> int:
    low, high = 1, max(piles)
    while low < high:
        mid = (low + high) // 2
        if sum((p + mid - 1) // mid for p in piles) <= hours:
            high = mid
        else:
            low = mid + 1
    return low
```

```js
function minSpeed(piles, hours) {
  let low = 1;
  let high = piles.reduce((a, b) => Math.max(a, b));
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    const needed = piles.reduce((sum, p) => sum + Math.ceil(p / mid), 0);
    if (needed <= hours) high = mid;
    else low = mid + 1;
  }
  return low;
}
```

### Monotonic stack: next greater element

The stack holds indices still waiting for an answer.

```python
def next_greater(nums: list[int]) -> list[int]:
    answer, stack = [-1] * len(nums), []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            answer[stack.pop()] = x
        stack.append(i)
    return answer
```

```js
function nextGreater(nums) {
  const answer = new Array(nums.length).fill(-1);
  const stack = [];
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack.at(-1)] < nums[i]) answer[stack.pop()] = nums[i];
    stack.push(i);
  }
  return answer;
}
```

### Monotonic deque: window maximum

```python
from collections import deque

def window_max(nums: list[int], k: int) -> list[int]:
    queue, answer = deque(), []
    for i, x in enumerate(nums):
        while queue and nums[queue[-1]] <= x:
            queue.pop()
        queue.append(i)
        if queue[0] <= i - k:
            queue.popleft()
        if i >= k - 1:
            answer.append(nums[queue[0]])
    return answer
```

```js
function windowMax(nums, k) {
  const queue = [];
  const answer = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    while (queue.length > head && nums[queue.at(-1)] <= nums[i]) queue.pop();
    queue.push(i);
    if (queue[head] <= i - k) head++;
    if (i >= k - 1) answer.push(nums[queue[head]]);
  }
  return answer;
}
```

### Heap: keep the k largest

JavaScript has no built-in heap, so be ready to write one.

```python
from heapq import heappush, heappushpop

def kth_largest(nums: list[int], k: int) -> int:
    heap = []
    for x in nums:
        if len(heap) < k:
            heappush(heap, x)
        else:
            heappushpop(heap, x)
    return heap[0]
```

```js
class MinHeap {
  constructor() {
    this.items = [];
  }

  push(value) {
    const a = this.items;
    let i = a.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (a[parent] <= a[i]) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }

  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      for (let i = 0; ; ) {
        let best = i;
        for (const child of [2 * i + 1, 2 * i + 2]) {
          if (child < a.length && a[child] < a[best]) best = child;
        }
        if (best === i) break;
        [a[i], a[best]] = [a[best], a[i]];
        i = best;
      }
    }
    return top;
  }
}

function kthLargest(nums, k) {
  const heap = new MinHeap();
  for (const x of nums) {
    heap.push(x);
    if (heap.items.length > k) heap.pop();
  }
  return heap.items[0];
}
```

### Merge intervals

```python
def merge(intervals: list[list[int]]) -> list[list[int]]:
    result = []
    for start, end in sorted(intervals):
        if result and start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result
```

```js
function merge(intervals) {
  const result = [];
  for (const [start, end] of [...intervals].sort((a, b) => a[0] - b[0])) {
    const last = result.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else result.push([start, end]);
  }
  return result;
}
```

### Values 1..n: put each one at its index

```python
def first_missing_positive(nums: list[int]) -> int:
    n = len(nums)
    for i in range(n):
        while 0 < nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    return next((i + 1 for i in range(n) if nums[i] != i + 1), n + 1)
```

```js
function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  }
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
}
```

### Grid BFS: shortest path

`0` is open, `1` is a wall.

```python
def shortest_path(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] or grid[-1][-1]:
        return -1
    seen, frontier, steps = {(0, 0)}, [(0, 0)], 0
    while frontier:
        following = []
        for r, c in frontier:
            if (r, c) == (rows - 1, cols - 1):
                return steps
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < rows and 0 <= y < cols and not grid[x][y] and (x, y) not in seen:
                    seen.add((x, y))
                    following.append((x, y))
        frontier, steps = following, steps + 1
    return -1
```

```js
function shortestPath(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  if (grid[0][0] || grid[rows - 1][cols - 1]) return -1;
  const seen = new Set([0]);
  let frontier = [[0, 0]];
  for (let steps = 0; frontier.length; steps++) {
    const following = [];
    for (const [r, c] of frontier) {
      if (r === rows - 1 && c === cols - 1) return steps;
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (x < 0 || x >= rows || y < 0 || y >= cols || grid[x][y] || seen.has(x * cols + y)) continue;
        seen.add(x * cols + y);
        following.push([x, y]);
      }
    }
    frontier = following;
  }
  return -1;
}
```

### Union-find

```python
def count_groups(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups = n
    for a, b in edges:
        a, b = find(a), find(b)
        if a != b:
            parent[a] = b
            groups -= 1
    return groups
```

```js
function countGroups(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let groups = n;
  for (const [u, v] of edges) {
    const a = find(u);
    const b = find(v);
    if (a !== b) {
      parent[a] = b;
      groups--;
    }
  }
  return groups;
}
```

### DP over amounts (unbounded knapsack)

```python
def coin_change(coins: list[int], amount: int) -> int:
    best = [0] + [float("inf")] * amount
    for coin in coins:
        for total in range(coin, amount + 1):
            best[total] = min(best[total], best[total - coin] + 1)
    return best[amount] if best[amount] < float("inf") else -1
```

```js
function coinChange(coins, amount) {
  const best = [0, ...new Array(amount).fill(Infinity)];
  for (const coin of coins) {
    for (let total = coin; total <= amount; total++) {
      best[total] = Math.min(best[total], best[total - coin] + 1);
    }
  }
  return best[amount] < Infinity ? best[amount] : -1;
}
```

- **Each item once** (0/1 knapsack): loop the amounts from high to low.

### Backtracking

Choose, recurse, undo.

```python
def subsets(nums: list[int]) -> list[list[int]]:
    result, path = [], []

    def dfs(start: int) -> None:
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return result
```

```js
function subsets(nums) {
  const result = [];
  const path = [];
  const dfs = (start) => {
    result.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(0);
  return result;
}
```

## 3. Language traps

| Topic | Python | JavaScript |
|---|---|---|
| Sort numbers | `nums.sort()` | `nums.sort((a, b) => a - b)`; the default sorts as text |
| 2D array | `[[0] * n for _ in range(m)]`, not `[[0] * n] * m` | `Array.from({ length: m }, () => new Array(n).fill(0))`, not `fill([])` |
| Copy | `nums[:]` (one level) | `nums.slice()` or `[...nums]` (one level) |
| Last element | `nums[-1]` | `nums.at(-1)`; `nums[-1]` is `undefined` |
| Queue | `deque.popleft()`; `list.pop(0)` is O(n) | `shift()` is O(n); keep a head index |
| Membership | `x in some_set`; `x in some_list` is O(n) | `set.has(x)`; `includes` is O(n) |
| Maximum of a large array | `max(nums)` | `Math.max(...nums)` can overflow the stack; use `reduce` |
| Division | `//` rounds down, `%` takes the divisor's sign | `Math.trunc` rounds to zero, `%` takes the dividend's sign |
| Big numbers | built in | `Number` is exact only up to `2**53 - 1`; use `BigInt` |
| Pair as a key | tuple `(r, c)` | a number `r * cols + c` or a string; arrays compare by identity |
| Deep recursion | limit is about 1,000 by default | a stack overflow at around ten thousand frames; use your own stack |
| Max heap | negate values in `heapq` | write the heap with the comparison reversed |

## 4. In the interview

1. Ask about the input: sorted or not, duplicates, negative values, empty array, maximum length and value range.
2. Say the brute force and its cost, then name the repeated work you will remove.
3. Dry run one normal example and one edge case before saying you are done.
4. Edge cases worth trying: empty, one element, all equal, already sorted, reverse sorted, all negative, answer at the very start or end, overflow.

## 5. Short on time? Do these 40

| # | Problem | Pattern |
|---|---|---|
| 1 | [Two Sum](02-hashing/two-sum/README.md) | Hashing |
| 2 | [Contains Duplicate](02-hashing/contains-duplicate/README.md) | Hashing |
| 3 | [Longest Consecutive Sequence](02-hashing/longest-consecutive-sequence/README.md) | Hashing |
| 4 | [Top K Frequent Elements](02-hashing/top-k-frequent-elements/README.md) | Hashing |
| 5 | [First Missing Positive](02-hashing/first-missing-positive/README.md) | Index as hash |
| 6 | [Majority Element](01-basics-and-simulation/majority-element/README.md) | Voting |
| 7 | [Move Zeroes](03-two-pointers/move-zeroes/README.md) | Two pointers |
| 8 | [Sort Colors](03-two-pointers/sort-colors/README.md) | Two pointers |
| 9 | [3Sum](03-two-pointers/3sum/README.md) | Two pointers |
| 10 | [Container With Most Water](03-two-pointers/container-with-most-water/README.md) | Two pointers |
| 11 | [Trapping Rain Water](03-two-pointers/trapping-rain-water/README.md) | Two pointers |
| 12 | [Next Permutation](03-two-pointers/next-permutation/README.md) | Two pointers |
| 13 | [Rotate Array](03-two-pointers/rotate-array/README.md) | Two pointers |
| 14 | [Best Time to Buy and Sell Stock](04-sliding-window/best-time-to-buy-and-sell-stock/README.md) | Sliding window |
| 15 | [Minimum Size Subarray Sum](04-sliding-window/minimum-size-subarray-sum/README.md) | Sliding window |
| 16 | [Subarray Sum Equals K](05-prefix-sum/subarray-sum-equals-k/README.md) | Prefix sum |
| 17 | [Product of Array Except Self](05-prefix-sum/product-of-array-except-self/README.md) | Prefix product |
| 18 | [Search in Rotated Sorted Array](07-binary-search/search-in-rotated-sorted-array/README.md) | Binary search |
| 19 | [Find Minimum in Rotated Sorted Array](07-binary-search/find-minimum-in-rotated-sorted-array/README.md) | Binary search |
| 20 | [Koko Eating Bananas](07-binary-search/koko-eating-bananas/README.md) | Binary search |
| 21 | [Median of Two Sorted Arrays](07-binary-search/median-of-two-sorted-arrays/README.md) | Binary search |
| 22 | [Daily Temperatures](08-stack-and-queue/daily-temperatures/README.md) | Monotonic stack |
| 23 | [Largest Rectangle in Histogram](08-stack-and-queue/largest-rectangle-in-histogram/README.md) | Monotonic stack |
| 24 | [Sliding Window Maximum](08-stack-and-queue/sliding-window-maximum/README.md) | Monotonic deque |
| 25 | [Kth Largest Element in an Array](09-heap/kth-largest-element-in-an-array/README.md) | Heap |
| 26 | [Jump Game](10-greedy/jump-game/README.md) | Greedy |
| 27 | [Gas Station](10-greedy/gas-station/README.md) | Greedy |
| 28 | [Merge Intervals](11-intervals/merge-intervals/README.md) | Intervals |
| 29 | [Insert Interval](11-intervals/insert-interval/README.md) | Intervals |
| 30 | [Set Matrix Zeroes](12-matrix/set-matrix-zeroes/README.md) | Matrix |
| 31 | [Spiral Matrix](12-matrix/spiral-matrix/README.md) | Matrix |
| 32 | [Rotate Image](12-matrix/rotate-image/README.md) | Matrix |
| 33 | [Maximum Subarray](13-dynamic-programming/maximum-subarray/README.md) | DP |
| 34 | [Maximum Product Subarray](13-dynamic-programming/maximum-product-subarray/README.md) | DP |
| 35 | [House Robber](13-dynamic-programming/house-robber/README.md) | DP |
| 36 | [Coin Change](13-dynamic-programming/coin-change/README.md) | DP |
| 37 | [Longest Increasing Subsequence](13-dynamic-programming/longest-increasing-subsequence/README.md) | DP |
| 38 | [Subsets](14-backtracking/subsets/README.md) | Backtracking |
| 39 | [Combination Sum](14-backtracking/combination-sum/README.md) | Backtracking |
| 40 | [Number of Islands](17-graphs/number-of-islands/README.md) | Graphs |
