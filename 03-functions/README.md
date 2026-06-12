# Task 3: Form Validation ✅

## المطلوب (مهمة من سوق العمل - User Registration):
اكتب function اسمها `validateUser` بتاخد object فيه:
- `name` (string)
- `email` (string)
- `age` (number)
- `password` (string)

ترجع object فيه:
- `isValid` (boolean): true لو كل البيانات صح
- `errors` (array): مصفوفة بالأخطاء لو فيه

## Rules:
1. `name` لازم يكون 3 حروف على الأقل
2. `email` لازم يكون فيه `@` و `.`
3. `age` لازم يكون 18 أو أكبر
4. `password` لازم يكون 6 حروف على الأقل

## مثال:
```javascript
validateUser({
  name: "Ali",
  email: "ali@example.com",
  age: 25,
  password: "123456"
})
// { isValid: true, errors: [] }

validateUser({
  name: "Al",
  email: "invalid",
  age: 16,
  password: "123"
})
// { isValid: false, errors: ["Name must be at least 3 characters", ...] }
```

## ملفات المشروع:
- `solution.js` - اكتب حلك هنا
- `test.js` - التستات
