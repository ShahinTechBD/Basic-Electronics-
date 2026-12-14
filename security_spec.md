# Security Specification — Shahin_Tech Basic Electronics

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections (`lessonStates`, `quizAttempts`, `circuits`, `certificates`) is strictly private to the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. Subcollection writes require the parent `/users/{userId}` profile document to exist (Master Gate).
3. `createdAt`, `issuedAt`, `uid`, and `userId` are immutable after creation.
4. All timestamps (`createdAt`, `updatedAt`, `issuedAt`) must equal `request.time`.
5. `EarnedCertificate` documents cannot be created unless `completionPercent >= 80 && examScore >= 75`, and are immutable (no update/delete by client once issued).
6. `QuizAttempt` records are append-only (no update once submitted) to prevent score tampering.
7. All arrays are strictly bounded (`weakTopics.size() <= 15`, `components.size() <= 60`, `wires.size() <= 120`) and all strings have explicit `.size()` upper bounds matching `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Cross-User Profile Read**: User B attempts `get` on `/users/userA`.
2. **Unverified Email Write**: User A with `email_verified: false` attempts to create `/users/userA`.
3. **Shadow Field Injection (Profile)**: User A creates `/users/userA` with extra field `isAdmin: true`.
4. **UID Spoofing**: User A creates `/users/userA/circuits/c1` with `userId: "userB"`.
5. **Orphaned Subcollection Write**: User A creates `/users/userA/lessonStates/m1-l1` before `/users/userA` exists.
6. **ID Poisoning**: User A attempts `create` on `/users/userA/circuits/bad$id..with..invalid..chars`.
7. **Timestamp Forgery**: User A creates `/users/userA` with `createdAt` set to a client-chosen past date instead of `request.time`.
8. **Immutable Field Mutation**: User A updates `/users/userA` changing `createdAt` or `uid`.
9. **Score Tampering**: User A attempts to `update` an existing `/users/userA/quizAttempts/q1` to raise `score` from `40` to `100`.
10. **Unearned Certificate Forgery**: User A attempts to create `/users/userA/certificates/cert1` with `completionPercent: 20` and `examScore: 50`.
11. **Oversized Note DoS**: User A writes a 5000-character string into `lessonStates/m1-l1.note` (limit 3000).
12. **Oversized Array Poisoning**: User A writes 200 items into `circuits/c1.wires` (limit 120) or passes non-string element in `quizAttempts/q1.weakTopics`.
