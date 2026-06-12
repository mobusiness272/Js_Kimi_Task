# Task 7: API Data Fetching 🌐

## المطلوب (مهمة من سوق العمل - Dashboard with API):
اكتب 3 functions باستخدام async/await:

### 1. `fetchUsers(apiUrl)`
بتجيب بيانات users من API. ترجع array من users.
لو فيه error، ترجع array فاضي `[]`.

### 2. `fetchUserById(apiUrl, userId)`
بتجيب user واحد بالـ id. لو مش لاقيه ترجع `null`.

### 3. `createUserSummary(users)`
بتاخد array من users وترجع summary object فيه:
- `total`: عدد الـ users
- `active`: عدد الـ users اللي `isActive: true`
- `averageAge`: متوسط الـ age (رقم عشري)

## User Object Structure:
```javascript
{
  id: 1,
  name: "Ahmed",
  email: "ahmed@test.com",
  age: 25,
  isActive: true
}
```

## ملفات المشروع:
- `solution.js` - اكتب حلك هنا
- `test.js` - التستات (بنستخدم mock للـ fetch)
- `mock-api.js` - بيانات وهمية للتجربة
