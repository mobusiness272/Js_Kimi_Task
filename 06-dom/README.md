# Task 6: Todo List DOM 📝

## المطلوب (مهمة من سوق العمل - Task Management App):
اكتب 3 functions بتشتغل مع DOM:

### 1. `createTodoElement(todo)`
بتنشئ HTML element للـ todo. الـ todo object فيه:
- `id` (number)
- `text` (string)
- `completed` (boolean)

الـ element لازم يكون `div` فيه:
- `span` للـ text (لو completed يكون عليه line-through)
- `button` للـ "Toggle" (تبديل الحالة)
- `button` للـ "Delete"

### 2. `toggleTodo(element, todo)`
بتبدل حالة الـ todo (completed / not completed) وتعدل الـ style.

### 3. `renderTodoList(container, todos)`
بتعرض كل الـ todos في الـ container.

## HTML Structure المطلوب:
```html
<div class="todo-item" data-id="1">
  <span class="todo-text">Buy groceries</span>
  <button class="toggle-btn">Toggle</button>
  <button class="delete-btn">Delete</button>
</div>
```

## CSS Classes:
- `.todo-item` - container
- `.todo-text` - النص
- `.completed` - text-decoration: line-through
- `.toggle-btn`, `.delete-btn` - الأزرار

## ملفات المشروع:
- `solution.js` - اكتب حلك هنا (functions بس، مش HTML كامل)
- `test.js` - التستات (بنستخدم jsdom)
- `index.html` - صفحة تجربة
