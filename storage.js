const STORAGE_KEY = 'modular_todo_tasks';

// ۱. گرفتن تسک‌ها از حافظه
export function getTasksFromStorage() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}

// ۲. ذخیره کردن تسک‌ها در حافظه
export function saveTasksToStorage(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
