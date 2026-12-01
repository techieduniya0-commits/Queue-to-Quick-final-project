/**
 * Phase 0 Security Specification Verification Suite for firestore.rules
 * Documents and verifies all "Dirty Dozen" payloads against the Eight Pillars.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
  enforcingGate: string;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Cross-user PII read on /users/{userId}',
    operation: 'get',
    path: '/users/userA',
    auth: { uid: 'userB', email_verified: true },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'request.auth.uid == userId',
  },
  {
    id: 2,
    name: 'Collection enumeration on /users',
    operation: 'list',
    path: '/users',
    auth: { uid: 'userA', email_verified: true },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'allow list: if false',
  },
  {
    id: 3,
    name: 'Shadow field privilege escalation on profile create',
    operation: 'create',
    path: '/users/userA',
    auth: { uid: 'userA', email_verified: true },
    payload: { uid: 'userA', isAdmin: true },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'isValidUserCreate -> data.keys().hasOnly(...)',
  },
  {
    id: 4,
    name: 'Shadow field injection on profile update',
    operation: 'update',
    path: '/users/userA',
    auth: { uid: 'userA', email_verified: true },
    payload: { role: 'admin' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'affectedKeys().hasOnly(...)',
  },
  {
    id: 5,
    name: 'Unverified email write attempt',
    operation: 'create',
    path: '/users/userA',
    auth: { uid: 'userA', email_verified: false },
    payload: { uid: 'userA', name: 'Spoofed' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'isVerifiedEmail()',
  },
  {
    id: 6,
    name: 'Identity spoofing on order create',
    operation: 'create',
    path: '/orders/ord-999',
    auth: { uid: 'userA', email_verified: true },
    payload: { id: 'ord-999', userId: 'userB', status: 'Paid' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'incoming().userId == request.auth.uid',
  },
  {
    id: 7,
    name: 'Order status shortcutting on create',
    operation: 'create',
    path: '/orders/ord-999',
    auth: { uid: 'userA', email_verified: true },
    payload: { id: 'ord-999', userId: 'userA', status: 'Collected' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: "incoming().status == 'Paid'",
  },
  {
    id: 8,
    name: 'Terminal state tampering on completed order',
    operation: 'update',
    path: '/orders/ord-collected',
    auth: { uid: 'userA', email_verified: true },
    payload: { status: 'Paid' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: '!isTerminalOrderStatus(existing().status)',
  },
  {
    id: 9,
    name: 'Client timestamp forgery on create',
    operation: 'create',
    path: '/orders/ord-time',
    auth: { uid: 'userA', email_verified: true },
    payload: { createdAt: '1999-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'incoming().createdAt == request.time',
  },
  {
    id: 10,
    name: 'Document ID poisoning attack',
    operation: 'create',
    path: '/orders/invalid$$id',
    auth: { uid: 'userA', email_verified: true },
    payload: { id: 'invalid$$id', userId: 'userA' },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'isValidId(orderId)',
  },
  {
    id: 11,
    name: 'Denial-of-Wallet oversized string injection',
    operation: 'update',
    path: '/users/userA',
    auth: { uid: 'userA', email_verified: true },
    payload: { name: 'A'.repeat(5000) },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'isValidUser -> data.name.size() <= 100',
  },
  {
    id: 12,
    name: 'Unscoped collection scrape on /orders',
    operation: 'list',
    path: '/orders',
    auth: { uid: 'userB', email_verified: true },
    expected: 'PERMISSION_DENIED',
    enforcingGate: 'resource.data.userId == request.auth.uid',
  },
];
