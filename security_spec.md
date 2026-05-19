# Security Specification for CloudStore

## Data Invariants
1. A user's profile can only be read and written by the owner of the profile.
2. Orders can only be created by an authenticated user.
3. Orders can only be read by the owner of the order.
4. Products are currently not writable by users (read-only for everyone).

## The Dirty Dozen Payloads

### 1. Identity Spoofing (Create User)
**Payload**: `{"uid": "someone_else_id", "email": "evil@attacker.com"}`
**Action**: CREATE /users/my_id
**Reason**: Should fail because `uid` in data must match `request.auth.uid`.

### 2. State Shortcutting (Update Order Status)
**Payload**: `{"status": "delivered"}`
**Action**: UPDATE /orders/order_123
**Reason**: Regular users should not be able to change order status.

### 3. Resource Poisoning (Massive User Display Name)
**Payload**: `{"displayName": "A".repeat(1000000)}`
**Action**: CREATE /users/my_id
**Reason**: String size should be strictly constrained.

### 4. PII Blanket Read
**Action**: LIST /users
**Reason**: Users should not be able to list all other users.

### 5. Foreign Order Read
**Action**: GET /orders/not_my_order
**Reason**: Orders can only be read by the `userId` owner.

### 6. Anonymous Write
**Action**: CREATE /orders/random_id
**Reason**: User must be signed in with a verified email.

### 7. Ghost Field Injection
**Payload**: `{"isAdmin": true, ...}`
**Action**: CREATE /users/my_id
**Reason**: Strict schema validation should reject unknown fields.

### 8. Order Piracy (Change Order Price)
**Payload**: `{"total": 0.01}`
**Action**: UPDATE /orders/my_order
**Reason**: Orders should be immutable after creation.

### 9. Product Defacement
**Action**: UPDATE /products/product_1
**Reason**: Products are read-only for public.

### 10. Malformed ID Path
**Action**: GET /users/!!invalid_id!!
**Reason**: `isValidId` should be enforced.

### 11. Relational Write Bypass (Create Order for someone else)
**Payload**: `{"userId": "another_user_uid", ...}`
**Action**: CREATE /orders/new_order
**Reason**: `userId` must match `request.auth.uid`.

### 12. Future Timestamp
**Payload**: `{"createdAt": "2099-01-01T00:00:00Z"}`
**Action**: CREATE /orders/new_order
**Reason**: Must use `request.time`.

## Test Runner
(Verifies all above return PERMISSION_DENIED)
- Test: Create user with spoofed UID -> DENY
- Test: Update order status -> DENY
- Test: List users -> DENY
- Test: Get foreign order -> DENY
- etc.
