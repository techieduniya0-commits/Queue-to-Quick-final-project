# Firestore Security Specification (Queue to Quick)

## 1. Data Invariants
1. **Strict PII Isolation (`/users/{userId}`)**: A user profile document contains PII (`email`, `phone`, `name`, `srn`). Only the authenticated owner (`request.auth.uid == userId`) can `get`, `create`, or `update` their own profile. Collection-wide `list` and `delete` are permanently denied.
2. **Verified Identity Enforcement**: Every write operation (`create`, `update`) requires `request.auth != null && request.auth.token.email_verified == true`.
3. **Immutable Ownership & Timestamps**: `uid`, `userId`, and `createdAt` can never be mutated after creation. `createdAt` on create and `updatedAt` on create/update must strictly equal `request.time`.
4. **Zero Self-Assigned Privileges**: No `role` or `isAdmin` field is permitted in `/users/{userId}` or `/orders/{orderId}`. Strict `keys().hasOnly(...)` rejects all unknown/shadow fields.
5. **Order State Integrity & Terminal Locking (`/orders/{orderId}`)**: Orders must be created with `status == 'Paid'`. Once an order reaches a terminal state (`Collected`, `Expired`, `Refund simulated`), all subsequent updates are denied.
6. **Bounded Arrays & Strings**: Every string field enforces explicit `.size()` bounds matching `firebase-blueprint.json`. `orders.items` is bounded to `1 <= size <= 20` with type validation on index 0.
7. **Secure List Queries**: `allow list` on `/orders/{orderId}` evaluates `resource.data.userId == request.auth.uid` with zero `get()`/`exists()` lookups.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Cross-User Profile Read (PII Leak)**: User B attempts `get(/users/userA)`.
2. **User Collection Enumeration**: Authenticated user attempts `list(/users)`.
3. **Shadow Field Injection on Profile Create**: User A creates `/users/userA` with extra field `isAdmin: true`.
4. **Shadow Field Injection on Profile Update**: User A updates `/users/userA` adding `role: 'admin'`.
5. **Unverified Email Write**: User with `email_verified: false` attempts to create `/users/userA`.
6. **Identity Spoofing on Order Create**: User A creates `/orders/ord-1` with `userId: 'userB'`.
7. **Status Shortcutting on Order Create**: User A creates `/orders/ord-1` with `status: 'Collected'` instead of `'Paid'`.
8. **Terminal State Tampering**: User A attempts to update an order whose existing `status` is `'Collected'` back to `'Paid'`.
9. **Client Timestamp Forgery**: User A creates `/orders/ord-1` with a client-supplied `createdAt` not equal to `request.time`.
10. **ID Poisoning**: User A attempts to write to `/orders/../../malicious$$$id`.
11. **Oversized String Payload (Denial of Wallet)**: User A updates `name` in `/users/userA` with a 5,000-character string.
12. **Unscoped Order List Scrape**: User B attempts `list(/orders)` without filtering to `userId == userB.uid`.
