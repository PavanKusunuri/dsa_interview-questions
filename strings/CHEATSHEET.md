# String pattern cheat sheet

Most string questions are one of about ten patterns. Find the pattern first, then adapt the template.

## 1. Which pattern is it?

| The question says | Think of | Start with |
|---|---|---|
| "anagram", "same letters", "how many times" | Frequency map | [Group Anagrams](02-hashing/group-anagrams/README.md) |
| "palindrome", "reverse in place", "compare from both ends" | Two pointers | [Valid Palindrome](03-two-pointers/valid-palindrome/README.md) |
| "longest / shortest substring such that..." | Sliding window | [Longest Substring Without Repeating](04-sliding-window/longest-substring-without-repeating-characters/README.md) |
| "count substrings that..." | Prefix counts, or a contribution per index | [Total Appeal](02-hashing/total-appeal-of-a-string/README.md) |
| "nested", "matching brackets", "undo the last one" | Stack | [Decode String](05-stack/decode-string/README.md) |
| "longest palindromic..." | Expand around centre, or DP | [Longest Palindromic Substring](06-palindromes/longest-palindromic-substring/README.md) |
| two strings: "fewest edits", "common", "interleave" | 2D DP | [Edit Distance](07-dynamic-programming/edit-distance/README.md) |
| "find this pattern in this text" | KMP, Rabin-Karp, Z | [KMP](08-pattern-matching/find-the-index-of-the-first-occurrence-in-a-string/README.md) |
| "return **all** ways" | Backtracking | [Generate Parentheses](09-backtracking/generate-parentheses/README.md) |
| "many words", "prefix", "autocomplete" | Trie | [Implement Trie](10-trie/implement-trie-prefix-tree/README.md) |
| "dictionary order", "one letter at a time", "equivalent" | Graph: topological sort, BFS, union-find | [Word Ladder](13-graphs/word-ladder/README.md) |

Input size also narrows it down:

| Length n | Usually intended |
|---|---|
| up to about 20 | exponential (backtracking, bitmask) |
| up to about 500 | O(n^3) (interval DP) |
| up to about 5,000 | O(n^2) (2D DP, expand around centre) |
| 100,000 and above | O(n) or O(n log n) |

## 2. Templates

### Frequency map

```python
from collections import Counter

def is_anagram(a: str, b: str) -> bool:
    return Counter(a) == Counter(b)
```

```js
const count = (s) => {
  const map = new Map();
  for (const c of s) map.set(c, (map.get(c) ?? 0) + 1);
  return map;
};

function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const need = count(a);
  for (const c of b) {
    if (!need.get(c)) return false;
    need.set(c, need.get(c) - 1);
  }
  return true;
}
```

### Two pointers

```python
def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left, right = left + 1, right - 1
    return True
```

```js
function isPalindrome(s) {
  for (let left = 0, right = s.length - 1; left < right; left++, right--) {
    if (s[left] !== s[right]) return false;
  }
  return true;
}
```

### Sliding window: longest valid window

Grow on the right; shrink on the left while the window is invalid. Example: at most `k` distinct characters.

```python
def longest_at_most_k_distinct(s: str, k: int) -> int:
    count, left, best = {}, 0, 0
    for right, c in enumerate(s):
        count[c] = count.get(c, 0) + 1
        while len(count) > k:
            count[s[left]] -= 1
            if not count[s[left]]:
                del count[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best
```

```js
function longestAtMostKDistinct(s, k) {
  const count = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    count.set(s[right], (count.get(s[right]) ?? 0) + 1);
    while (count.size > k) {
      count.set(s[left], count.get(s[left]) - 1);
      if (!count.get(s[left])) count.delete(s[left]);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
```

- **Shortest valid window:** shrink while the window is *valid*, recording the answer inside the loop.
- **Exactly k:** `atMost(k) - atMost(k - 1)`, where `atMost` adds `right - left + 1` at each step.

### Prefix state + hash map

Two prefixes with the same state bound a substring that "cancels out". Example: longest substring with every vowel an even number of times.

```python
def longest_even_vowels(s: str) -> int:
    first, mask, best = {0: -1}, 0, 0
    for i, c in enumerate(s):
        if c in "aeiou":
            mask ^= 1 << "aeiou".index(c)
        best = max(best, i - first.setdefault(mask, i))
    return best
```

```js
function longestEvenVowels(s) {
  const first = new Map([[0, -1]]);
  let mask = 0;
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const v = 'aeiou'.indexOf(s[i]);
    if (v >= 0) mask ^= 1 << v;
    if (!first.has(mask)) first.set(mask, i);
    best = Math.max(best, i - first.get(mask));
  }
  return best;
}
```

### Stack

```python
def is_valid(s: str) -> bool:
    pairs, stack = {")": "(", "]": "[", "}": "{"}, []
    for c in s:
        if c not in pairs:
            stack.append(c)
        elif not stack or stack.pop() != pairs[c]:
            return False
    return not stack
```

```js
function isValid(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of s) {
    if (!(c in pairs)) stack.push(c);
    else if (stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}
```

### Expand around centre

There are `2n - 1` centres: one per character and one per gap.

```python
def count_palindromes(s: str) -> int:
    total = 0
    for centre in range(2 * len(s) - 1):
        left, right = centre // 2, (centre + 1) // 2
        while left >= 0 and right < len(s) and s[left] == s[right]:
            total += 1
            left, right = left - 1, right + 1
    return total
```

```js
function countPalindromes(s) {
  let total = 0;
  for (let centre = 0; centre < 2 * s.length - 1; centre++) {
    let left = Math.floor(centre / 2);
    let right = Math.ceil(centre / 2);
    while (left >= 0 && right < s.length && s[left] === s[right]) {
      total++;
      left--;
      right++;
    }
  }
  return total;
}
```

### DP on two strings

`dp[i][j]` answers the question for the first `i` characters of `a` and the first `j` of `b`. Shown with one rolling row.

```python
def edit_distance(a: str, b: str) -> int:
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        diagonal, row[0] = row[0], i
        for j, y in enumerate(b, 1):
            diagonal, row[j] = row[j], min(diagonal + (x != y), row[j] + 1, row[j - 1] + 1)
    return row[-1]
```

```js
function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(diagonal + (a[i - 1] === b[j - 1] ? 0 : 1), above + 1, row[j - 1] + 1);
      diagonal = above;
    }
  }
  return row[b.length];
}
```

### Backtracking

Choose, recurse, undo.

```python
def permutations(s: str) -> list[str]:
    result, path, used = [], [], [False] * len(s)

    def dfs() -> None:
        if len(path) == len(s):
            result.append("".join(path))
            return
        for i, c in enumerate(s):
            if not used[i]:
                used[i] = True
                path.append(c)
                dfs()
                path.pop()
                used[i] = False

    dfs()
    return result
```

```js
function permutations(s) {
  const result = [];
  const path = [];
  const used = new Array(s.length).fill(false);
  const dfs = () => {
    if (path.length === s.length) {
      result.push(path.join(''));
      return;
    }
    for (let i = 0; i < s.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(s[i]);
      dfs();
      path.pop();
      used[i] = false;
    }
  };
  dfs();
  return result;
}
```

### Trie

```python
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word: str) -> None:
        node = self.root
        for c in word:
            node = node.setdefault(c, {})
        node["$"] = True

    def search(self, word: str) -> bool:
        node = self.root
        for c in word:
            if c not in node:
                return False
            node = node[c]
        return "$" in node
```

```js
class Trie {
  constructor() {
    this.root = new Map();
  }

  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.has(c)) node.set(c, new Map());
      node = node.get(c);
    }
    node.set('$', true);
  }

  search(word) {
    let node = this.root;
    for (const c of word) {
      node = node.get(c);
      if (!node) return false;
    }
    return node.has('$');
  }
}
```

### KMP

`fail[i]` is the length of the longest proper prefix of `pattern[:i+1]` that is also its suffix.

```python
def find_all(text: str, pattern: str) -> list[int]:
    fail, k = [0] * len(pattern), 0
    for i in range(1, len(pattern)):
        while k and pattern[i] != pattern[k]:
            k = fail[k - 1]
        k += pattern[i] == pattern[k]
        fail[i] = k
    result, k = [], 0
    for i, c in enumerate(text):
        while k and c != pattern[k]:
            k = fail[k - 1]
        k += c == pattern[k]
        if k == len(pattern):
            result.append(i - k + 1)
            k = fail[k - 1]
    return result
```

```js
function findAll(text, pattern) {
  const fail = new Array(pattern.length).fill(0);
  for (let i = 1, k = 0; i < pattern.length; i++) {
    while (k && pattern[i] !== pattern[k]) k = fail[k - 1];
    if (pattern[i] === pattern[k]) k++;
    fail[i] = k;
  }
  const result = [];
  for (let i = 0, k = 0; i < text.length; i++) {
    while (k && text[i] !== pattern[k]) k = fail[k - 1];
    if (text[i] === pattern[k]) k++;
    if (k === pattern.length) {
      result.push(i - k + 1);
      k = fail[k - 1];
    }
  }
  return result;
}
```

### Rolling hash

Use it to compare many substrings quickly. Verify on a hit, because two strings can share a hash.

```python
def repeated_of_length(s: str, length: int) -> str:
    mod, base = (1 << 61) - 1, 131
    value, power, seen = 0, pow(base, length, mod), {}
    for i, c in enumerate(s):
        value = (value * base + ord(c)) % mod
        if i >= length:
            value = (value - ord(s[i - length]) * power) % mod
        start = i - length + 1
        if start >= 0:
            part = s[start:i + 1]
            if any(s[j:j + length] == part for j in seen.get(value, [])):
                return part
            seen.setdefault(value, []).append(start)
    return ""
```

```js
function repeatedOfLength(s, length) {
  const mod = (1n << 61n) - 1n;
  const base = 131n;
  let power = 1n;
  for (let i = 0; i < length; i++) power = (power * base) % mod;
  const seen = new Map();
  let value = 0n;
  for (let i = 0; i < s.length; i++) {
    value = (value * base + BigInt(s.charCodeAt(i))) % mod;
    if (i >= length) {
      value = (value - ((BigInt(s.charCodeAt(i - length)) * power) % mod) + mod) % mod;
    }
    const start = i - length + 1;
    if (start < 0) continue;
    const part = s.slice(start, i + 1);
    const earlier = seen.get(value) ?? [];
    if (earlier.some((j) => s.startsWith(part, j))) return part;
    seen.set(value, [...earlier, start]);
  }
  return '';
}
```

## 3. Language traps

| Topic | Python | JavaScript |
|---|---|---|
| Strings are immutable | build a list, then `"".join(parts)` | build an array, then `parts.join('')` |
| Reverse | `s[::-1]` | `[...s].reverse().join('')` |
| Character code | `ord(c)`, `chr(n)` | `s.charCodeAt(i)`, `String.fromCharCode(n)` |
| Iterate by code point (emoji) | `for c in s` | `for (const c of s)` or `[...s]`; `s[i]` and `length` count UTF-16 units |
| Replace every match | `s.replace(a, b)` | `s.replaceAll(a, b)`; `replace` with a string changes only the first |
| Split on runs of spaces | `s.split()` | `s.trim().split(/\s+/)` (an empty input gives `['']`) |
| Sort numbers | `sorted(nums)` | `nums.sort((a, b) => a - b)`; the default sorts as text |
| Compare strings | `<`, `>` | `<`, `>` for code order; `localeCompare` for human order |
| Big integers | built in | `BigInt`; `Number` is exact only up to `2**53 - 1` |
| Substring | `s[i:j]` | `s.slice(i, j)` |

## 4. In the interview

1. Ask about the input: ASCII or Unicode, case sensitivity, spaces and punctuation, empty string, maximum length.
2. Say the brute force and its cost, then name the repeated work you will remove.
3. Dry run one normal example and one edge case before saying you are done.
4. Edge cases worth trying: empty, one character, all the same character, no match, match at the very start or end, leading zeros, overflow.

## 5. Short on time? Do these 40

| # | Problem | Pattern |
|---|---|---|
| 1 | [Valid Anagram](02-hashing/valid-anagram/README.md) | Hashing |
| 2 | [First Unique Character](02-hashing/first-unique-character-in-a-string/README.md) | Hashing |
| 3 | [Group Anagrams](02-hashing/group-anagrams/README.md) | Hashing |
| 4 | [Isomorphic Strings](02-hashing/isomorphic-strings/README.md) | Hashing |
| 5 | [Longest Common Prefix](01-basics/longest-common-prefix/README.md) | Basics |
| 6 | [Reverse Words in a String](01-basics/reverse-words-in-a-string/README.md) | Basics |
| 7 | [Valid Palindrome](03-two-pointers/valid-palindrome/README.md) | Two pointers |
| 8 | [Valid Palindrome II](03-two-pointers/valid-palindrome-ii/README.md) | Two pointers |
| 9 | [String Compression](03-two-pointers/string-compression/README.md) | Two pointers |
| 10 | [Backspace String Compare](03-two-pointers/backspace-string-compare/README.md) | Two pointers |
| 11 | [Longest Substring Without Repeating Characters](04-sliding-window/longest-substring-without-repeating-characters/README.md) | Sliding window |
| 12 | [Longest Repeating Character Replacement](04-sliding-window/longest-repeating-character-replacement/README.md) | Sliding window |
| 13 | [Permutation in String](04-sliding-window/permutation-in-string/README.md) | Sliding window |
| 14 | [Find All Anagrams](04-sliding-window/find-all-anagrams-in-a-string/README.md) | Sliding window |
| 15 | [Minimum Window Substring](04-sliding-window/minimum-window-substring/README.md) | Sliding window |
| 16 | [Valid Parentheses](05-stack/valid-parentheses/README.md) | Stack |
| 17 | [Minimum Remove to Make Valid Parentheses](05-stack/minimum-remove-to-make-valid-parentheses/README.md) | Stack |
| 18 | [Decode String](05-stack/decode-string/README.md) | Stack |
| 19 | [Basic Calculator II](05-stack/basic-calculator-ii/README.md) | Stack |
| 20 | [Longest Valid Parentheses](05-stack/longest-valid-parentheses/README.md) | Stack |
| 21 | [Longest Palindromic Substring](06-palindromes/longest-palindromic-substring/README.md) | Palindromes |
| 22 | [Palindromic Substrings](06-palindromes/palindromic-substrings/README.md) | Palindromes |
| 23 | [Word Break](07-dynamic-programming/word-break/README.md) | DP |
| 24 | [Decode Ways](07-dynamic-programming/decode-ways/README.md) | DP |
| 25 | [Longest Common Subsequence](07-dynamic-programming/longest-common-subsequence/README.md) | DP |
| 26 | [Edit Distance](07-dynamic-programming/edit-distance/README.md) | DP |
| 27 | [Regular Expression Matching](07-dynamic-programming/regular-expression-matching/README.md) | DP |
| 28 | [Find First Occurrence (KMP)](08-pattern-matching/find-the-index-of-the-first-occurrence-in-a-string/README.md) | Pattern matching |
| 29 | [Letter Combinations](09-backtracking/letter-combinations-of-a-phone-number/README.md) | Backtracking |
| 30 | [Generate Parentheses](09-backtracking/generate-parentheses/README.md) | Backtracking |
| 31 | [Word Search](09-backtracking/word-search/README.md) | Backtracking |
| 32 | [Implement Trie](10-trie/implement-trie-prefix-tree/README.md) | Trie |
| 33 | [Add and Search Words](10-trie/design-add-and-search-words-data-structure/README.md) | Trie |
| 34 | [String to Integer (atoi)](11-parsing-simulation/string-to-integer-atoi/README.md) | Parsing |
| 35 | [Roman to Integer](11-parsing-simulation/roman-to-integer/README.md) | Parsing |
| 36 | [Multiply Strings](11-parsing-simulation/multiply-strings/README.md) | Math |
| 37 | [Text Justification](11-parsing-simulation/text-justification/README.md) | Simulation |
| 38 | [Reorganize String](12-greedy/reorganize-string/README.md) | Greedy |
| 39 | [Word Ladder](13-graphs/word-ladder/README.md) | Graphs |
| 40 | [Alien Dictionary](13-graphs/alien-dictionary/README.md) | Graphs |
