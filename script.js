
let tasks = [];

// DOM Elements
const taskForm = document.getElementById('task-form');
const taskBody = document.getElementById('task-body');
const filterSubject = document.getElementById('filterSubject');
const sortBtn = document.getElementById('sortDate');


const renderTasks = (data = tasks) => {
    taskBody.innerHTML = '';
    data.forEach(task => {
       
        const { name, subject, date } = task;
        const row = `<tr>
            <td>${name}</td>
            <td>${subject}</td>
            <td>${date}</td>
        </tr>`;
        taskBody.insertAdjacentHTML('beforeend', row);
    });
};

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTask = {
        name: document.getElementById('taskName').value,
        subject: document.getElementById('subject').value,
        date: document.getElementById('dueDate').value
    };
    tasks.push(newTask);
    renderTasks();
    taskForm.reset();
});

const fetchApiData = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');
        const data = await response.json();
        const apiDiv = document.getElementById('api-output');
        data.map(item => {
            apiDiv.innerHTML += `<p><strong>Remote Task:</strong> ${item.title}</p>`;
        });
    } catch (error) {
        console.error("Error fetching API:", error);
    }
};


filterSubject.addEventListener('change', (e) => {
    const selected = e.target.value;
    const filtered = selected === 'All' ? tasks : tasks.filter(t => t.subject === selected);
    renderTasks(filtered);
});

sortBtn.addEventListener('click', () => {
    const sorted = [...tasks].sort((a, b) => new Date(a.date) - new Date(b.date));
    renderTasks(sorted);
});


fetchApiData();