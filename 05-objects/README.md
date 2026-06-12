# Task 5: User Profile Management 👤

## المطلوب (مهمة من سوق العمل - Social Media / Dashboard):
اكتب 3 functions:

### 1. `createUserProfile(name, email, role)`
بتنشئ profile object فيه:
- `id`: random number من 1000 لـ 9999
- `name`, `email`, `role`
- `createdAt`: تاريخ النهاردة
- `isActive`: true

### 2. `updateProfile(profile, updates)`
بتعدل الـ profile بـ updates object (بدون ما تغير الـ id أو createdAt).

### 3. `getProfileSummary(profile)`
ترجع string بالشكل ده:
```
"User: [name] ([role]) - Active since [createdAt]"
```

## مثال:
```javascript
const user = createUserProfile("Sara", "sara@work.com", "developer");
// { id: 4521, name: "Sara", email: "sara@work.com", role: "developer", ... }

const updated = updateProfile(user, { role: "senior developer", isActive: false });
// { id: 4521, name: "Sara", role: "senior developer", isActive: false, ... }

getProfileSummary(updated);
// "User: Sara (senior developer) - Active since 2024-01-15"
```

## ملفات المشروع:
- `solution.js` - اكتب حلك هنا
- `test.js` - التستات
