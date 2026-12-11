const STORAGE_KEY = "students";
const form = document.getElementById("studentForm");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("tableBody");
const msg = document.getElementById("msg");
let editIndex = null; // null = adding, number = editing that row

// READ: get all students from local storage
function getStudents() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

// Save the whole list back to local storage
function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Display all records in the table
function showStudents() {
  const students = getStudents();
  tableBody.innerHTML = "";

  if (students.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6" class="empty">No students yet. Add one above.</td></tr>';
    return;
  }

  students.forEach((s, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${i + 1}</td>
      <td></td><td></td><td></td><td></td>
      <td class="btns">
        <button class="edit" onclick="editStudent(${i})">Edit</button>
        <button class="delete" onclick="deleteStudent(${i})">Delete</button>
      </td>`;
    // textContent prevents HTML injection from user input
    row.children[1].textContent = s.name;
    row.children[2].textContent = s.email;
    row.children[3].textContent = s.age;
    row.children[4].textContent = s.course;
    tableBody.appendChild(row);
  });
}

// CREATE and UPDATE
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    age: document.getElementById("age").value,
    course: document.getElementById("course").value.trim()
  };
  const students = getStudents();

  if (editIndex === null) {
    students.push(student);          // CREATE
    msg.textContent = "Student added.";
  } else {
    students[editIndex] = student;   // UPDATE
    msg.textContent = "Student updated.";
  }

  saveStudents(students);
  resetForm();
  showStudents();
});

// Load a record into the form for editing
function editStudent(index) {
  const s = getStudents()[index];
  document.getElementById("name").value = s.name;
  document.getElementById("email").value = s.email;
  document.getElementById("age").value = s.age;
  document.getElementById("course").value = s.course;
  editIndex = index;
  saveBtn.textContent = "Update student";
  cancelBtn.hidden = false;
  msg.textContent = "";
}

// DELETE
function deleteStudent(index) {
  if (!confirm("Delete this student?")) return;
  const students = getStudents();
  students.splice(index, 1);
  saveStudents(students);
  if (editIndex === index) resetForm();
  msg.textContent = "Student deleted.";
  showStudents();
}

function resetForm() {
  form.reset();
  editIndex = null;
  saveBtn.textContent = "Add student";
  cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", () => {
  resetForm();
  msg.textContent = "";
});

// Show saved records when the page loads
showStudents();
