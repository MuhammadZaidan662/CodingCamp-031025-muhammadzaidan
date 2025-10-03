// Mengambil elemen-elemen DOM yang dibutuhkan
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoListContainer = document.getElementById('todo-list');
const deleteAllButton = document.getElementById('delete-all-button');
const filterButton = document.getElementById('filter-button');
const noTaskFound = document.getElementById('no-task-found');

// 1. Inisialisasi To-Do List dari Local Storage
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all'; // 'all', 'completed', 'pending'

// Fungsi untuk menyimpan To-Do List ke Local Storage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Fungsi untuk merender (menampilkan) daftar To-Do
function renderTodos() {
    todoListContainer.innerHTML = ''; // Kosongkan daftar yang ada
    
    // Terapkan filter
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'completed') return todo.status === 'Completed';
        if (currentFilter === 'pending') return todo.status === 'Pending';
        return true; // Filter 'all'
    });

    if (filteredTodos.length === 0) {
        // Tampilkan pesan "No task found"
        todoListContainer.innerHTML = `<tr><td colspan="4" id="no-task-found">No task found</td></tr>`;
        return;
    }

    // Tampilkan setiap item To-Do
    filteredTodos.forEach((todo, index) => {
        const row = todoListContainer.insertRow();
        row.dataset.id = todo.id; // Gunakan ID unik untuk DOM

        // Td untuk TASK
        const taskCell = row.insertCell(0);
        taskCell.textContent = todo.task;
        if (todo.status === 'Completed') {
            taskCell.style.textDecoration = 'line-through';
        }

        // Td untuk DUE DATE
        row.insertCell(1).textContent = todo.date;

        // Td untuk STATUS
        const statusCell = row.insertCell(2);
        statusCell.textContent = todo.status;
        statusCell.className = todo.status.toLowerCase(); // Tambahkan kelas untuk styling status

        // Td untuk ACTIONS (Delete dan Toggle Status)
        const actionsCell = row.insertCell(3);

        // Tombol Toggle Status (Tandai Selesai/Belum)
        const toggleButton = document.createElement('button');
        toggleButton.textContent = todo.status === 'Pending' ? 'Done' : 'Undo';
        toggleButton.className = 'action-button status-toggle';
        toggleButton.onclick = () => toggleStatus(todo.id); 
        actionsCell.appendChild(toggleButton);

        // Tombol Delete
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'action-button delete-task';
        deleteButton.onclick = () => deleteTodo(todo.id);
        actionsCell.appendChild(deleteButton);
    });
}

// 2. Fungsi Add To-Do (diaktifkan saat submit form)
todoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // **VALIDATE INPUT FORM** [cite: 18]
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
        alert('Please fill in both the task and the due date.'); // Validasi Dasar
        return;
    }

    const newTodo = {
        // Gunakan timestamp atau UUID sebagai ID unik
        id: Date.now(), 
        task: task,
        date: date,
        status: 'Pending' // Status awal
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();

    // Reset Form
    todoInput.value = '';
    dateInput.value = '';
});

// 3. Fungsi Delete To-Do
function deleteTodo(idToDelete) {
    // Filter array untuk menghapus item berdasarkan ID
    todos = todos.filter(todo => todo.id !== idToDelete);
    saveTodos();
    renderTodos();
}

// 4. Fungsi Toggle Status
function toggleStatus(idToToggle) {
    const todo = todos.find(t => t.id === idToToggle);
    if (todo) {
        // Ganti status antara Pending dan Completed
        todo.status = todo.status === 'Pending' ? 'Completed' : 'Pending';
        saveTodos();
        renderTodos();
    }
}

// 5. Fungsi Delete All
deleteAllButton.addEventListener('click', function() {
    if (confirm('Are you sure you want to delete ALL tasks?')) {
        todos = [];
        saveTodos();
        renderTodos();
    }
});

// 6. Fungsi Filter
filterButton.addEventListener('click', function() {
    // Logika bergantian filter: all -> pending -> completed -> all
    if (currentFilter === 'all') {
        currentFilter = 'pending';
        filterButton.textContent = 'FILTER: Pending';
    } else if (currentFilter === 'pending') {
        currentFilter = 'completed';
        filterButton.textContent = 'FILTER: Completed';
    } else {
        currentFilter = 'all';
        filterButton.textContent = 'FILTER: ALL';
    }
    
    renderTodos();
});

// Panggil render saat halaman dimuat
document.addEventListener('DOMContentLoaded', renderTodos);