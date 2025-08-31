import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Todo App', () => {
  // Тест добавления новой задачи
  test('добавляет новую задачу при нажатии Enter', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('What needs to be done?');
    
    fireEvent.change(input, { target: { value: 'Новая задача' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    
    expect(screen.getByText('Новая задача')).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  // Тест не добавляет пустую задачу
  test('не добавляет пустую задачу', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('What needs to be done?');
    const initialItemsCount = screen.getByText(/items? left/).textContent;
    
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    
    const finalItemsCount = screen.getByText(/items? left/).textContent;
    expect(initialItemsCount).toBe(finalItemsCount);
  });

  // Тест переключения состояния задачи
  test('переключает состояние задачи при клике на кнопку', () => {
    render(<App />);
    const todoItem = screen.getByText('Тестовое задание').closest('li');
    const toggleButton = todoItem.querySelector('.todo-toggle');
    
    expect(todoItem).not.toHaveClass('completed');
    
    fireEvent.click(toggleButton);
    
    expect(todoItem).toHaveClass('completed');
  });

  // Тест фильтрации задач
  test('фильтрует задачи по состоянию', () => {
    render(<App />);
    
    // Проверяем, что изначально показаны все задачи
    expect(screen.getByText('Тестовое задание')).toBeInTheDocument();
    expect(screen.getByText('Прекрасный код')).toBeInTheDocument();
    expect(screen.getByText('Покрытие тестами')).toBeInTheDocument();
    
    // Переключаемся на "Active"
    fireEvent.click(screen.getByText('Active'));
    expect(screen.getByText('Тестовое задание')).toBeInTheDocument();
    expect(screen.queryByText('Прекрасный код')).not.toBeInTheDocument();
    expect(screen.getByText('Покрытие тестами')).toBeInTheDocument();
    
    // Переключаемся на "Completed"
    fireEvent.click(screen.getByText('Completed'));
    expect(screen.queryByText('Тестовое задание')).not.toBeInTheDocument();
    expect(screen.getByText('Прекрасный код')).toBeInTheDocument();
    expect(screen.queryByText('Покрытие тестами')).not.toBeInTheDocument();
  });

  // Тест подсчета активных задач
  test('правильно подсчитывает количество активных задач', () => {
    render(<App />);
    
    expect(screen.getByText('2 items left')).toBeInTheDocument();
    
    // Переключаем одну задачу
    const todoItem = screen.getByText('Тестовое задание').closest('li');
    const toggleButton = todoItem.querySelector('.todo-toggle');
    fireEvent.click(toggleButton);
    
    expect(screen.getByText('1 item left')).toBeInTheDocument();
  });

  // Тест очистки выполненных задач
  test('очищает выполненные задачи', () => {
    render(<App />);
    
    expect(screen.getByText('Прекрасный код')).toBeInTheDocument();
    expect(screen.getByText('Clear completed')).toBeInTheDocument();
    
    fireEvent.click(screen.getByText('Clear completed'));
    
    expect(screen.queryByText('Прекрасный код')).not.toBeInTheDocument();
    expect(screen.queryByText('Clear completed')).not.toBeInTheDocument();
  });

  // Тест отображения кнопки "Clear completed" только при наличии выполненных задач
  test('показывает кнопку "Clear completed" только при наличии выполненных задач', () => {
    render(<App />);
    
    // Изначально есть выполненная задача
    expect(screen.getByText('Clear completed')).toBeInTheDocument();
    
    // Очищаем выполненные
    fireEvent.click(screen.getByText('Clear completed'));
    
    // Кнопка должна исчезнуть
    expect(screen.queryByText('Clear completed')).not.toBeInTheDocument();
  });

  // Тест правильного отображения единственного числа
  test('правильно отображает единственное число для одной задачи', () => {
    render(<App />);
    
    // Делаем выполненной одну из активных задач
    const todoItem = screen.getByText('Тестовое задание').closest('li');
    const toggleButton = todoItem.querySelector('.todo-toggle');
    fireEvent.click(toggleButton);
    
    expect(screen.getByText('1 item left')).toBeInTheDocument();
  });

  // Тест инициализации с тестовыми данными
  test('инициализируется с тестовыми данными', () => {
    render(<App />);
    
    expect(screen.getByText('Тестовое задание')).toBeInTheDocument();
    expect(screen.getByText('Прекрасный код')).toBeInTheDocument();
    expect(screen.getByText('Покрытие тестами')).toBeInTheDocument();
    
    // Проверяем, что одна задача уже выполнена
    const completedTask = screen.getByText('Прекрасный код').closest('li');
    expect(completedTask).toHaveClass('completed');
  });

  // Тест доступности (accessibility)
  test('имеет правильные aria-label для кнопок переключения', () => {
    render(<App />);
    
    const toggleButtons = screen.getAllByRole('button', { name: /Mark as/ });
    expect(toggleButtons.length).toBeGreaterThan(0);
    
    // Проверяем, что у невыполненной задачи правильный label
    const incompleteTodo = screen.getByText('Тестовое задание').closest('li');
    const incompleteToggle = incompleteTodo.querySelector('.todo-toggle');
    expect(incompleteToggle).toHaveAttribute('aria-label', 'Mark as complete');
    
    // Проверяем, что у выполненной задачи правильный label
    const completedTodo = screen.getByText('Прекрасный код').closest('li');
    const completedToggle = completedTodo.querySelector('.todo-toggle');
    expect(completedToggle).toHaveAttribute('aria-label', 'Mark as incomplete');
  });
});