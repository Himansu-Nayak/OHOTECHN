import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const checkoutSource = fs.readFileSync(
  path.resolve('src/app/(marketing)/checkout/page.tsx'),
  'utf8'
);

test('1. Checkout displays Cashfree PG option exactly once', () => {
  const matches = checkoutSource.match(/Cashfree PG \(₹ INR\)/g) || [];
  assert.equal(matches.length, 1);
});

test('2. Checkout displays Pay with Cashfree submit button exactly once', () => {
  const matches = checkoutSource.match(/Pay with Cashfree/g) || [];
  assert.equal(matches.length, 1);
});

test('3. Legacy non-Cashfree payment selector cards are removed', () => {
  assert.equal(checkoutSource.includes('Razorpay PG'), false);
  assert.equal(checkoutSource.includes('Direct UPI / QR'), false);
  assert.equal(checkoutSource.includes('UPIHost — Self-Hosted UPI'), false);
  assert.equal(checkoutSource.includes('Demo Quick Pay'), false);
});

test('4. Checkout enforces double-click and concurrent submit protection', () => {
  assert.equal(checkoutSource.includes('isSubmittingRef'), true);
  assert.equal(checkoutSource.includes('if (isLoading || isSubmittingRef.current) return;'), true);
  assert.equal(checkoutSource.includes('disabled={isLoading || !cart?.items?.length || totalAmount <= 0}'), true);
});
