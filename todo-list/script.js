
// 1. Récupérer les éléments HTML
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const remainingCount = document.getElementById("remainingCount");
const completedCount = document.getElementById("completedCount");

// 2. Charger les tâches sauvegardées
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 3. Sauvegarder les tâches dans le navigateur
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 4. Afficher les tâches
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Contenu de la tâche
        const taskContent = document.createElement("div");
        taskContent.className = "task-content";

        // Case à cocher
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Texte de la tâche
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        taskContent.appendChild(checkbox);
        taskContent.appendChild(taskText);

        // Bouton supprimer
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            saveTasks();
            displayTasks();
        });

        li.appendChild(taskContent);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    // 5. Mettre à jour les compteurs
    const remaining = tasks.filter(task => !task.completed).length;
    const completed = tasks.filter(task => task.completed).length;

    remainingCount.textContent =
        `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;

    completedCount.textContent =
        `${completed} terminée${completed > 1 ? "s" : ""}`;

    // 6. Afficher ou masquer le message vide
    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

// 7. Ajouter une nouvelle tâche
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Veuillez saisir une tâche !");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();
}

// 8. Écouter le clic sur le bouton Ajouter
addButton.addEventListener("click", addTask);

// 9. Ajouter une tâche avec la touche Entrée
taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

// 10. Afficher les tâches au chargement de la page
displayTasks();
