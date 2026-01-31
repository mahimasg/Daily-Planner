document.addEventListener('DOMContentLoaded', () => {
    // Planner Logic
    const plannerForm = document.getElementById('planner-form');
    if (plannerForm) {
        plannerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const mood = document.getElementById('mood-select').value;
            const taskInput = document.getElementById('task-input').value;
            
            if (!taskInput.trim()) return;

            // Update Mood Display
            const moodDisplay = document.getElementById('selected-mood-display');
            moodDisplay.textContent = mood;

            // Add Task to List
            const taskList = document.getElementById('task-list');
            const li = document.createElement('li');
            li.className = 'task-item';
            li.textContent = taskInput;
            
            // Add a simple delete button for extra usability
            const deleteBtn = document.createElement('span');
            deleteBtn.textContent = '✕';
            deleteBtn.style.cursor = 'pointer';
            deleteBtn.style.color = '#999';
            deleteBtn.onclick = () => li.remove();
            
            li.appendChild(deleteBtn);
            taskList.appendChild(li);

            // Clear Input
            document.getElementById('task-input').value = '';
            
            // Optional: Show the results section if it was hidden
            document.querySelector('.results-section').style.display = 'block';
        });
    }

    // Goals Logic
    const goalsForm = document.getElementById('goals-form');
    if (goalsForm) {
        goalsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const notesText = document.getElementById('notes-textarea').value;
            if (!notesText.trim()) return;

            const notesDisplay = document.getElementById('saved-notes-display');
            const noteDiv = document.createElement('div');
            noteDiv.className = 'saved-note';
            
            // Add current date for context
            const date = new Date().toLocaleDateString();
            noteDiv.innerHTML = `<small style="color: grey;">${date}</small><br>${notesText}`;
            
            // Prepend so newest is on top
            notesDisplay.insertBefore(noteDiv, notesDisplay.firstChild);

            // Clear Input
            document.getElementById('notes-textarea').value = '';
        });
    }
});
