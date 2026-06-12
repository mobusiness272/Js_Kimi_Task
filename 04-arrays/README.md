# Task 4: Shopping Cart Operations 🛒

## المطلوب (مهمة من سوق العمل - E-commerce Cart):
اكتب 3 functions:

### 1. `addToCart(cart, item)`
بتضيف منتج للـ cart. الـ item object فيه `id`, `name`, `price`, `quantity`.
لو المنتج موجود (نفس الـ id)، تزود الـ quantity بس.

### 2. `removeFromCart(cart, itemId)`
بتشيل منتج من الـ cart بالـ id.

### 3. `calculateCartTotal(cart)`
بتحسب الـ total price لكل المنتجات في الـ cart.

## مثال:
```javascript
let cart = [];
cart = addToCart(cart, { id: 1, name: "Phone", price: 500, quantity: 1 });
// [{ id: 1, name: "Phone", price: 500, quantity: 1 }]

cart = addToCart(cart, { id: 1, name: "Phone", price: 500, quantity: 2 });
// [{ id: 1, name: "Phone", price: 500, quantity: 3 }]

cart = addToCart(cart, { id: 2, name: "Case", price: 20, quantity: 1 });
// [{ id: 1, ... quantity: 3 }, { id: 2, ... quantity: 1 }]

calculateCartTotal(cart); // 500*3 + 20*1 = 1520
```

## ملفات المشروع:
- `solution.js` - اكتب حلك هنا
- `test.js` - التستات
