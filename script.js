function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    const taskList = document.getElementById('taskList');
    const listItem = document.createElement('li');
    listItem.className = 'list-group-item d-flex justify-content-between align-items-center bg-none text-white mb-2';

    // Task text span
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;

// Remove button
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        taskList.removeChild(listItem);
    };
    removeButton.className = 'remove-btn bg-danger text-white bodrer-0 rounded';

    // Complete button
    const completeButton = document.createElement('button');
    completeButton.innerHTML = 'Complete '; // Green checkmark icon
    completeButton.onclick = () => {
        taskSpan.classList.toggle('completed');
        listItem.classList.toggle('bg-secondary');
    };
    completeButton.className = 'complete-btn bg-success textdecoration-none text-white bodrer-0 rounded ';

    

    // Append everything
    listItem.appendChild(completeButton);
    listItem.appendChild(taskSpan);
    listItem.appendChild(removeButton);

    taskList.appendChild(listItem);

    taskInput.value = ''; // Clear input field
}