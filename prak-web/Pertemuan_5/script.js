
// Menambahkan tugas baru dengan batas maksimal 5 tugas
todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();
    

    // Validasi minimal 3 karakter
    if (taskText.length < 3) {
        inputError.textContent =
            "Tugas harus terdiri dari minimal 3 karakter.";
        inputError.style.display = "block";
        taskInput.classList.add("error");
        taskInput.focus();
        return;
    }

    const tasks = getTasks();

    // Membatasi jumlah tugas maksimal 5
    if (tasks.length >= 5) {
        alert("Batas maksimal 5 tugas sudah tercapai!");

        taskInput.value = "";
        taskInput.focus();
        return;
    }

    // Menghilangkan pesan error
    inputError.style.display = "none";
    taskInput.classList.remove("error");

    // Menambahkan tugas baru
    tasks.push({
        text: taskText,
        completed: false
    });

    // Menyimpan dan menampilkan tugas
    saveTasks(tasks);
    renderTasks();

    // Mengosongkan input setelah berhasil
    taskInput.value = "";
    taskInput.focus();
});
