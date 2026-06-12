# Task 2: Product Price Calculator 💰

## المطلوب (مهمة من سوق العمل - E-commerce):
اكتب function اسمها `calculateTotalPrice` بتاخد:
- `price` (number): سعر المنتج
- `quantity` (number): الكمية
- `discount` (number): نسبة الخصم بالـ % (مثلاً 10 يعني 10%)

ترجع الـ total price بعد الخصم.

## Formula:
```
total = (price * quantity) * (1 - discount/100)
```

## مثال:
```javascript
calculateTotalPrice(100, 2, 10) // 180 (200 - 10%)
calculateTotalPrice(50, 3, 0)   // 150 (مفيش خصم)
```

## ملفات المشروع:
- `solution.js` - اكتب حلك هنا
- `test.js` - التستات

## تشغيل التست:
```bash
npm test -- tasks/02-variables/test.js
```
