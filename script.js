const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];

function renderTable() {
    tableBody.innerHTML = "";
    students.forEach((student, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>${student.age}</td>
                <td><button onclick="deleteStudent(${index})">Delete</button></td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value;
    const age = document.getElementById("age").value;

    if (!name || !email || !course || !age) {
        alert("Please fill all fields");
        return;
    }

    const student = { name, email, course, age };
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    form.reset();
    renderTable();
});

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

renderTable();
