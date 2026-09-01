import { getTasksFromStorage, saveTasksToStorage } from './storage.js';
import { renderTasks, clearInput, getInputValue } from './ui.js';

// ۱. دیتای اصلی برنامه (State)
let tasks = getTasksFromStorage();

// ۲. اولین نمایش تسک‌ها موقع لود صفحه
renderTasks(tasks);

// ۳. مدیریت فرم و اضافه کردن تسک جدید
const todoForm = document.getElementById('todo-form');

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = getInputValue();
    if (!text) return; // اگر خالی بود اضافه نکن

    const newTask = {
        id: Date.now(),
        text: text,
        isCompleted: false
    };

    tasks.push(newTask);
    saveTasksToStorage(tasks);
    renderTasks(tasks);
    clearInput();
});

// ۴. مدیریت کلیک روی لیست (تکمیل یا حذف تسک) با Event Delegation
const taskList = document.getElementById('task-list');

taskList.addEventListener('click', (e) => {
    const taskItem = e.target.closest('.task-item');
    if (!taskItem) return;

    const taskId = Number(taskItem.getAttribute('data-id'));

    // اگر روی دکمه حذف کلیک شد
    if (e.target.classList.contains('delete-btn')) {
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasksToStorage(tasks);
        renderTasks(tasks);
    }

    // اگر روی چک‌باکس یا متن کلیک شد (تغییر وضعیت انجام شده/نشده)
    if (e.target.classList.contains('toggle-check') || e.target.classList.contains('task-text')) {
        tasks = tasks.map(task => {
            if (task.id === taskId) {
                return { ...task, isCompleted: !task.isCompleted };
            }
            return task;
        });
        saveTasksToStorage(tasks);
        renderTasks(tasks);
    }
});
