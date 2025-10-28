document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('task-form');
    const taskTitle = document.getElementById('task-title');
    const taskDescription = document.getElementById('task-description');
    const tasksContainer = document.getElementById('tasks-container');

    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!taskTitle.value.trim()) {
            alert('Пожалуйста, введите название задачи');
            return;
        }
        
        addTask(taskTitle.value, taskDescription.value);
        taskForm.reset();
    });

    function addTask(title, description) {
        const emptyMessage = tasksContainer.querySelector('.empty');
        if (emptyMessage) {
            emptyMessage.remove();
        }
        
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        
        taskCard.innerHTML = `
            <div class="task-title">${escapeHtml(title)}</div>
            ${description ? `<div class="task-description">${escapeHtml(description)}</div>` : ''}
            <div class="task-actions">
                <button class="btn-delete">Удалить</button>
            </div>
        `;
        
        const deleteBtn = taskCard.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', function() {
            taskCard.remove();
            
            if (tasksContainer.children.length === 0) {
                const emptyMsg = document.createElement('p');
                emptyMsg.className = 'empty';
                emptyMsg.textContent = 'Задачи отсутствуют';
                tasksContainer.appendChild(emptyMsg);
            }
        });
        
        tasksContainer.appendChild(taskCard);
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});