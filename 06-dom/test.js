/**
 * @jest-environment jsdom
 */

const { createTodoElement, toggleTodo, renderTodoList } = require('./solution');

describe('Task 6: Todo List DOM', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  test('creates todo element with correct structure', () => {
    const todo = { id: 1, text: "Buy groceries", completed: false };
    const element = createTodoElement(todo);

    expect(element.tagName).toBe('DIV');
    expect(element.className).toBe('todo-item');
    expect(element.getAttribute('data-id')).toBe('1');

    const span = element.querySelector('.todo-text');
    expect(span.textContent).toBe('Buy groceries');
    expect(span.classList.contains('completed')).toBe(false);

    const buttons = element.querySelectorAll('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0].textContent).toBe('Toggle');
    expect(buttons[1].textContent).toBe('Delete');
  });

  test('marks completed todo with line-through', () => {
    const todo = { id: 2, text: "Done task", completed: true };
    const element = createTodoElement(todo);
    const span = element.querySelector('.todo-text');

    expect(span.classList.contains('completed')).toBe(true);
  });

  test('toggles todo completion status', () => {
    const todo = { id: 1, text: "Test", completed: false };
    const element = createTodoElement(todo);
    const span = element.querySelector('.todo-text');

    toggleTodo(element, todo);
    expect(todo.completed).toBe(true);
    expect(span.classList.contains('completed')).toBe(true);

    toggleTodo(element, todo);
    expect(todo.completed).toBe(false);
    expect(span.classList.contains('completed')).toBe(false);
  });

  test('renders all todos in container', () => {
    const container = document.createElement('div');
    const todos = [
      { id: 1, text: "Task 1", completed: false },
      { id: 2, text: "Task 2", completed: true }
    ];

    renderTodoList(container, todos);
    const items = container.querySelectorAll('.todo-item');
    expect(items).toHaveLength(2);
  });
});
