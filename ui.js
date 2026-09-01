const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const taskInput = document.getElementById('task-input');

// ۱. تابع رندر کردن تمام تسک‌ها روی صفحه
export function renderTasks(tasks) {
    // خالی کردن لیست قبل از چاپ مجدد
    taskList.innerHTML = '';

    // به‌روزرسانی تعداد تسک‌ها
    taskCount.textContent = `تعداد کارها: ${tasks.length}`;

    // اگر تسکی نبود، پیام مناسب نشون بده
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-msg">هیچ کاری در لیست وجود ندارد. روز آرامی در پیش داری! ✨</li>';
        return;
    }

    // ایجاد المان‌های هر تسک
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.isCompleted ? 'completed' : ''}`;
        li.setAttribute('data-id', task.id);

        li.innerHTML = `
      <input type="checkbox" class="toggle-check" ${task.isCompleted ? 'checked' : ''}>
      <span class="task-text">${task.text}</span>
      <button class="delete-btn" title="حذف تسک">🗑️</button>
    `;

        taskList.appendChild(li);
    });
}

// ۲. پاک کردن و فوکوس مجدد روی ورودی
export function clearInput() {
    taskInput.value = '';
    taskInput.focus();
}

// ۳. گرفتن مقدار متن ورودی
export function getInputValue() {
    return taskInput.value.trim();
}
