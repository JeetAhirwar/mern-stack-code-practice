# MERN Stack CodePractice

## Purpose

Dedicated practical coding-practice environment for improving MERN Stack implementation skills. Goal is to build coding muscle memory, problem-solving ability, and confidence in writing code independently.

## Learning Approach

```
MICRO → SMALL → MEDIUM → MACRO → REAL-WORLD → COMPLETE PROJECTS
```

Difficulty measured across 4 dimensions:
- **Scope** — kitna code/feature
- **Concepts** — kitne concepts combine ho rahe hain
- **Thinking** — kitna khud design karna padega
- **Real-world complexity** — production ke kitne close

## AI Dependency Progression

```
Initially:   Attempt → Hint → Attempt → Review
Later:       Requirement → Architecture → Implementation → Review
Eventually:  Requirement only → Independent design + implement + test
```

## Rules

1. Learner attempts first, AI provides hints gradually
2. Preserve learner's original attempts
3. No premature solutions
4. README is a living progress document
5. Git commits must be meaningful

---

## Progress

### JavaScript
- [x] JS-M-001 — Frequency Counter (Objects + Loop + Counting)
- [x] JS-M-002 — Frequency Counter Variation (Numbers + Operator Precedence)
- [x] JS-M-003 — Array Chunking (Slice + For Loop + Push)

### React
- [ ] Coming soon

### Node.js
- [ ] Coming soon

### Express
- [ ] Coming soon

### MongoDB
- [ ] Coming soon

### MERN Integration
- [ ] Coming soon

---

## Completed Practice

### JavaScript

**JS-M-001 — Frequency Counter**
- File: `#1-FrequencyCounter/frequencyCounter.js`
- Concepts: Object creation, for...of loop, object property access, undefined handling, || operator, counting pattern
- Teaching mode: Visual Execution Mode
- Status: ✅ Complete
- Date: Aug 2026

**JS-M-002 — Frequency Counter Variation**
- File: `#1-FrequencyCounter/frequencyCounter.js` (same function, tested with numbers)
- Input: `[1, 2, 3, 2, 1, 3, 3]` → `{ '1': 2, '2': 2, '3': 3 }`
- Concepts: Same counting pattern works for numbers, operator precedence bug encountered and fixed
- Bug learned: `(a || 0 + 1)` vs `(a || 0) + 1` — parentheses matter!
- Status: ✅ Complete
- Date: Aug 2026

**JS-M-003 — Array Chunking**
- File: `JS-M-003 — Array Chunking/chunkArray.js`
- Input: `[1, 2, 3, 4, 5], 2` → `[[1, 2], [3, 4], [5]]`
- Concepts: For loop with variable increment, `slice(start, end)` method, `push()` method, handling last incomplete chunk
- Bugs encountered: `chunks.push = ...` instead of `chunks.push(...)`, naming inconsistency
- Status: ✅ Complete
- Date: Aug 2026

---

## Current Focus

JavaScript Micro Tasks — building foundational implementation skills

## Key Learnings

- Visual execution tracing helps understand code flow step by step
- `undefined || 0` pattern: default value when property doesn't exist
- `frequencies[value] = (frequencies[value] || 0) + 1` — counting pattern
- **Operator precedence:** `(a || 0 + 1)` evaluates as `a || 1` — always use parentheses correctly!
- Object keys are always strings in JavaScript, even when using numbers
- `array.slice(start, end)` — end index is NOT included
- `chunks.push(...)` — push is a method, use parentheses not assignment
- For loop can increment by variable amount: `i = i + size`

## Major Milestones

- [x] Repository initialized
- [x] Practice framework defined (4-dimension difficulty model)
- [x] First Micro task completed
- [x] Second Micro task completed (variation + debugging)
- [x] Third Micro task completed (array chunking)
