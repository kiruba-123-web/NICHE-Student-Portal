
// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch("https://niche-student-portal-backend.onrender.com/register/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const result = await response.text();

            if (response.ok) {
                const payload = JSON.parse(
                    atob(result.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))
                );

                const role = payload.role;

                if (role === "STUDENT" || role === "ADMIN") {
                    localStorage.setItem("token", result);
                    localStorage.setItem("role", role);

                    if (role === "STUDENT") {
                        window.location.href = "home.html";
                    } else {
                        window.location.href = "adminHome.html";
                    }
                } else {
                    alert("Invalid user role");
                    localStorage.clear();
                }

            } else {
                alert("Invalid email or password");
            }

        } catch (error) {
            console.error("Login Error:", error);
            alert("Unable to connect to server");
        }
    });
}


// LOAD STUDENT DETAILS
async function loadStudentDetails() {

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/studentDetails/myProfile",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            alert("Unable to load student details");
            return;
        }

        const student = await response.json();

        document.getElementById("studentName").textContent = student.name;
        document.getElementById("studentId").textContent = student.id;
        document.getElementById("studentEmail").textContent = student.email;
        document.getElementById("department").textContent = student.dept;
        document.getElementById("year").textContent = student.year;
        document.getElementById("semester").textContent = student.sem;

    } catch (error) {
        console.error("Error:", error);
        alert("Server connection failed");
    }
}


// LOGOUT
function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "login.html";
}


// RUN ONLY ON STUDENT HOME PAGE
if (document.getElementById("studentName")) {
    loadStudentDetails();
}


// LOAD ALL STUDENT RECORDS
async function loadAllStudents() {

    const token = localStorage.getItem("token");
    const tableBody = document.getElementById("studentTableBody");

    if (!tableBody) return;

    try {
        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/studentDetails/readstud",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            tableBody.innerHTML =
                `<tr><td colspan="6">Unable to load student records.</td></tr>`;
            return;
        }

        const students = await response.json();

        tableBody.innerHTML = "";

        if (students.length === 0) {
            tableBody.innerHTML =
                `<tr><td colspan="6">No student records found.</td></tr>`;
            return;
        }

        students.forEach(student => {
            const row = document.createElement("tr");

            [
                student.id,
                student.name,
                student.email,
                student.dept,
                student.year,
                student.sem
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Student Loading Error:", error);
        tableBody.innerHTML =
            `<tr><td colspan="6">Server connection failed.</td></tr>`;
    }
}


// RUN ON STUDENT DETAILS PAGE
if (document.getElementById("studentTableBody")) {
    loadAllStudents();
}


// ADD STUDENT ACCOUNT AND DETAILS
const addStudentForm = document.getElementById("addStudentForm");

if (addStudentForm) {
    addStudentForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const token = localStorage.getItem("token");

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const dept = document.getElementById("dept").value;
        const year = Number(document.getElementById("year").value);
        const sem = Number(document.getElementById("sem").value);

        try {
            // STEP 1: CREATE STUDENT LOGIN ACCOUNT
            const accountResponse = await fetch(
                "https://niche-student-portal-backend.onrender.com/register/createAccount",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password,
                        role: "STUDENT"
                    })
                }
            );

            if (!accountResponse.ok) {
                alert("Unable to create student account");
                return;
            }

            const loginId = Number(await accountResponse.text());

            // STEP 2: SAVE STUDENT DETAILS
            const detailsResponse = await fetch(
                `https://niche-student-portal-backend.onrender.com/studentDetails/stud/${loginId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        dept: dept,
                        year: year,
                        sem: sem
                    })
                }
            );

            if (detailsResponse.ok) {
                alert("Student account and details created successfully!");
                addStudentForm.reset();
            } else {
                alert("Account created, but student details could not be saved. Login ID: " + loginId);
            }

        } catch (error) {
            console.error("Add Student Error:", error);
            alert("Server connection failed");
        }
    });
}



// SUBJECTS MANAGEMENT

const addSubjectForm = document.getElementById("addSubjectForm");
const subjectTableBody = document.getElementById("subjectTableBody");


// HIDE ADD FORM FOR STUDENTS
const userRole = localStorage.getItem("role");

if (addSubjectForm && userRole === "STUDENT") {
    addSubjectForm.closest(".student-card").style.display = "none";
}


// ADD SUBJECT (ADMIN ONLY)
if (addSubjectForm) {
    addSubjectForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (localStorage.getItem("role") !== "ADMIN") {
            alert("Only Admin can add subjects");
            return;
        }

        const token = localStorage.getItem("token");

        const subjectName = document.getElementById("subjectName").value;
        const subjectCode = document.getElementById("subjectCode").value;
        const year = document.getElementById("year").value;
        const sem = document.getElementById("sem").value;

        try {
            const response = await fetch("https://niche-student-portal-backend.onrender.com/Subjects/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    subjectName: subjectName,
                    subjectCode: subjectCode,
                    year: year,
                    sem: sem
                })
            });

            if (response.ok) {
                alert("Subject added successfully!");
                addSubjectForm.reset();
                loadAllSubjects();
            } else {
                alert("Unable to add subject. Check the subject details.");
            }

        } catch (error) {
            console.error("Add Subject Error:", error);
            alert("Server connection failed");
        }
    });
}


// LOAD ALL SUBJECTS (ADMIN AND STUDENT)
async function loadAllSubjects() {

    if (!subjectTableBody) return;

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch("https://niche-student-portal-backend.onrender.com/Subjects/read", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            subjectTableBody.innerHTML =
                `<tr><td colspan="6">Unable to load subjects.</td></tr>`;
            return;
        }

        const subjects = await response.json();

        subjectTableBody.innerHTML = "";

        if (subjects.length === 0) {
            subjectTableBody.innerHTML =
                `<tr><td colspan="6">No subjects found.</td></tr>`;
            return;
        }

        subjects.forEach(subject => {

            const row = document.createElement("tr");

            [
                subject.subjectId,
                subject.subjectName,
                subject.subjectCode,
                subject.year,
                subject.sem
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            if (role === "ADMIN") {

                const editButton = document.createElement("button");
                editButton.textContent = "Edit";
                editButton.onclick = () => editSubject(subject);

                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.onclick = () => deleteSubject(subject.subjectId);

                actionCell.append(editButton, deleteButton);
            } else {
                actionCell.textContent = "View Only";
            }

            row.appendChild(actionCell);
            subjectTableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Load Subjects Error:", error);
        subjectTableBody.innerHTML =
            `<tr><td colspan="6">Server connection failed.</td></tr>`;
    }
}


// UPDATE SUBJECT (ADMIN ONLY)

// STORE SUBJECT ID
let selectedSubjectId = null;


// OPEN EDIT MODAL
function editSubject(subject) {

    selectedSubjectId = subject.subjectId;

    document.getElementById("editSubjectName").value = subject.subjectName;
    document.getElementById("editSubjectCode").value = subject.subjectCode;
    document.getElementById("editYear").value = subject.year;
    document.getElementById("editSem").value = subject.sem;

    document.getElementById("editSubjectModal").hidden = false;
}


// CLOSE EDIT MODAL

const cancelEditButton = document.getElementById("cancelEditButton");

if (cancelEditButton) {
    cancelEditButton.addEventListener("click", function () {
        document.getElementById("editSubjectModal").hidden = true;
    });
}



// SAVE UPDATED SUBJECT

const editSubjectForm = document.getElementById("editSubjectForm");

if (editSubjectForm) {
    editSubjectForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const token = localStorage.getItem("token");

        const subjectName = document.getElementById("editSubjectName").value;
        const subjectCode = document.getElementById("editSubjectCode").value;
        const year = document.getElementById("editYear").value;
        const sem = document.getElementById("editSem").value;

        try {
            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/Subjects/update/${selectedSubjectId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        subjectName,
                        subjectCode,
                        year,
                        sem
                    })
                }
            );

            if (response.ok) {
                alert("Subject updated successfully!");
                document.getElementById("editSubjectModal").hidden = true;
                loadAllSubjects();
            } else {
                alert("Unable to update subject.");
            }

        } catch (error) {
            console.error("Update Subject Error:", error);
            alert("Server connection failed");
        }
    });
}




// DELETE SUBJECT (ADMIN ONLY)
async function deleteSubject(id) {

    if (!confirm("Are you sure you want to delete this subject?")) {
        return;
    }

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/Subjects/delete/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (response.ok) {
            alert("Subject deleted successfully!");
            loadAllSubjects();
        } else {
            alert("Unable to delete subject.");
        }

    } catch (error) {
        console.error("Delete Subject Error:", error);
        alert("Server connection failed");
    }
}


// RUN ONLY ON SUBJECTS PAGE
if (subjectTableBody) {
    loadAllSubjects();
}



// DEPARTMENT MANAGEMENT

const addDepartmentForm = document.getElementById("addDepartmentForm");
const departmentTableBody = document.getElementById("departmentTableBody");

// HIDE ADD FORM FOR STUDENTS
if (addDepartmentForm && localStorage.getItem("role") === "STUDENT") {
    addDepartmentForm.closest(".student-card").style.display = "none";
}


// ADD DEPARTMENT (ADMIN ONLY)
if (addDepartmentForm) {

    addDepartmentForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (localStorage.getItem("role") !== "ADMIN") {
            alert("Only Admin can add departments");
            return;
        }

        const token = localStorage.getItem("token");

        const departmentName =
            document.getElementById("departmentName").value;

        const description =
            document.getElementById("description").value;

        try {
            const response = await fetch(
                "https://niche-student-portal-backend.onrender.com/Department/adddept",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        departmentName: departmentName,
                        description: description
                    })
                }
            );

            if (response.ok) {
                alert("Department added successfully!");
                addDepartmentForm.reset();
                loadAllDepartments();
            } else {
                alert("Unable to add department.");
            }

        } catch (error) {
            console.error("Add Department Error:", error);
            alert("Server connection failed");
        }
    });
}


// LOAD ALL DEPARTMENTS
async function loadAllDepartments() {

    if (!departmentTableBody) return;

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Department/readDept",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            departmentTableBody.innerHTML =
                `<tr><td colspan="4">Unable to load departments.</td></tr>`;
            return;
        }

        const departments = await response.json();

        departmentTableBody.innerHTML = "";

        if (departments.length === 0) {
            departmentTableBody.innerHTML =
                `<tr><td colspan="4">No departments found.</td></tr>`;
            return;
        }

        departments.forEach(department => {

            const row = document.createElement("tr");

            [
                department.id,
                department.departmentName,
                department.description
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

        if (localStorage.getItem("role") === "ADMIN") {
    actionCell.innerHTML = `
        <button onclick="editDepartment(${department.id})">Edit</button>
        <button onclick="deleteDepartment(${department.id})">Delete</button>
    `;
} else {
    actionCell.textContent = "View Only";
}

            row.appendChild(actionCell);
            departmentTableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Department Loading Error:", error);
        departmentTableBody.innerHTML =
            `<tr><td colspan="4">Server connection failed.</td></tr>`;
    }
}


// RUN ONLY ON DEPARTMENT PAGE
if (departmentTableBody) {
    loadAllDepartments();
}



let selectedDepartmentId = null;

// EDIT DEPARTMENT
function editDepartment(id) {

    selectedDepartmentId = id;

    const token = localStorage.getItem("token");

    fetch("https://niche-student-portal-backend.onrender.com/Department/readDept", {
        headers: {
            "Authorization": "Bearer " + token
        }
    })
    .then(response => response.json())
    .then(departments => {

        const department = departments.find(dep => dep.id === id);

        if (!department) return;

        document.getElementById("editDepartmentName").value =
            department.departmentName;

        document.getElementById("editDescription").value =
            department.description || "";

        document.getElementById("editDepartmentModal").hidden = false;
    })
    .catch(error => console.error("Edit Department Error:", error));
}


async function deleteDepartment(id) {

    if (!confirm("Are you sure you want to delete this department?")) {
        return;
    }

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/Department/delete/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (response.ok) {
            alert("Department deleted successfully!");
            loadAllDepartments();
        } else {
            alert("Unable to delete department.");
        }

    } catch (error) {
        console.error("Delete Department Error:", error);
        alert("Server connection failed");
    }
}


const editDepartmentForm = document.getElementById("editDepartmentForm");

if (editDepartmentForm) {

    editDepartmentForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const token = localStorage.getItem("token");

        const departmentName =
            document.getElementById("editDepartmentName").value;

        const description =
            document.getElementById("editDescription").value;

        try {
            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/Department/update/${selectedDepartmentId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        departmentName: departmentName,
                        description: description
                    })
                }
            );

            if (response.ok) {
                alert("Department updated successfully!");

                document.getElementById("editDepartmentModal").hidden = true;

                loadAllDepartments();
            } else {
                alert("Unable to update department.");
            }

        } catch (error) {
            console.error("Update Department Error:", error);
            alert("Server connection failed");
        }
    });
}

const cancelDepartmentEdit = document.getElementById("cancelDepartmentEdit");

if (cancelDepartmentEdit) {
    cancelDepartmentEdit.addEventListener("click", function () {
        document.getElementById("editDepartmentModal").hidden = true;
    });
}



// EXAM MANAGEMENT - LOAD SUBJECTS

const examSubjectDropdown = document.getElementById("examSubject");
const editExamSubjectDropdown = document.getElementById("editExamSubject");

async function loadExamSubjects() {

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Subjects/read",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            alert("Unable to load subjects");
            return;
        }

        const subjects = await response.json();

        if (examSubjectDropdown) {
            examSubjectDropdown.innerHTML =
                '<option value="">Select Subject</option>';
        }

        if (editExamSubjectDropdown) {
            editExamSubjectDropdown.innerHTML =
                '<option value="">Select Subject</option>';
        }

        subjects.forEach(subject => {

            const option1 = document.createElement("option");
            option1.value = subject.subjectId;
            option1.textContent = subject.subjectName;

            const option2 = option1.cloneNode(true);

            if (examSubjectDropdown) {
                examSubjectDropdown.appendChild(option1);
            }

            if (editExamSubjectDropdown) {
                editExamSubjectDropdown.appendChild(option2);
            }
        });

    } catch (error) {
        console.error("Load Exam Subjects Error:", error);
    }
}


// RUN ONLY ON EXAM PAGE
if (examSubjectDropdown) {
    loadExamSubjects();
}



const addExamForm = document.getElementById("addExamForm");

if (addExamForm) {

    addExamForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const token = localStorage.getItem("token");

        const subjectId = document.getElementById("examSubject").value;

        const exam = {
            examName: document.getElementById("examName").value,
            examDate: document.getElementById("examDate").value,
            startTime: document.getElementById("startTime").value,
            endTime: document.getElementById("endTime").value,
            examType: document.getElementById("examType").value,
            year: Number(document.getElementById("examYear").value),
            sem: Number(document.getElementById("examSem").value)
        };

        try {
            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/exam/add/${subjectId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify(exam)
                }
            );

            if (response.ok) {
                alert("Exam added successfully!");
                addExamForm.reset();
                loadAllExams();
            } else {
                const message = await response.text();
                alert("Unable to add exam: " + message);
            }

        } catch (error) {
            console.error("Add Exam Error:", error);
            alert("Server connection failed");
        }
    });
}



// LOAD ALL EXAMS

const examTableBody = document.getElementById("examTableBody");

async function loadAllExams() {

    if (!examTableBody) return;

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/exam/read",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            examTableBody.innerHTML =
                `<tr><td colspan="10">Unable to load exams</td></tr>`;
            return;
        }

        const exams = await response.json();

        examTableBody.innerHTML = "";

        if (exams.length === 0) {
            examTableBody.innerHTML =
                `<tr><td colspan="10">No exams found</td></tr>`;
            return;
        }

        exams.forEach(exam => {

            const row = document.createElement("tr");

            const values = [
                exam.examId,
                exam.examName,
                exam.examDate,
                exam.startTime,
                exam.endTime,
                exam.examType,
                exam.year,
                exam.sem,
                exam.subject?.subjectName || ""
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

           if (localStorage.getItem("role") === "ADMIN") {
    actionCell.innerHTML = `
        <button onclick="editExam(${exam.examId})">Edit</button>
        <button onclick="deleteExam(${exam.examId})">Delete</button>
    `;
} else {
    actionCell.textContent = "View Only";
}

            row.appendChild(actionCell);
            examTableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Load Exams Error:", error);
    }
}


// RUN ONLY ON EXAM PAGE
if (examTableBody) {
    loadAllExams();
}



let selectedExamId = null;

// EDIT EXAM
async function editExam(id) {

    selectedExamId = id;

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/exam/read",
            {
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        const exams = await response.json();

        const exam = exams.find(item => item.examId === id);

        if (!exam) return;

        document.getElementById("editExamName").value = exam.examName;
        document.getElementById("editExamDate").value = exam.examDate;
        document.getElementById("editStartTime").value = exam.startTime;
        document.getElementById("editEndTime").value = exam.endTime;
        document.getElementById("editExamType").value = exam.examType;
        document.getElementById("editExamYear").value = exam.year;
        document.getElementById("editExamSem").value = exam.sem;
        document.getElementById("editExamSubject").value =
            exam.subject?.subjectId || "";

        document.getElementById("editExamModal").hidden = false;

    } catch (error) {
        console.error("Edit Exam Error:", error);
        alert("Unable to load exam details");
    }
}



const editExamForm = document.getElementById("editExamForm");

if (editExamForm) {

    editExamForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const token = localStorage.getItem("token");

        const subjectId = document.getElementById("editExamSubject").value;

        const exam = {
            examName: document.getElementById("editExamName").value,
            examDate: document.getElementById("editExamDate").value,
            startTime: document.getElementById("editStartTime").value,
            endTime: document.getElementById("editEndTime").value,
            examType: document.getElementById("editExamType").value,
            year: Number(document.getElementById("editExamYear").value),
            sem: Number(document.getElementById("editExamSem").value)
        };

        try {
            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/exam/update/${selectedExamId}/${subjectId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify(exam)
                }
            );

            if (response.ok) {
                alert("Exam updated successfully!");

                document.getElementById("editExamModal").hidden = true;

                loadAllExams();
            } else {
                alert("Unable to update exam.");
            }

        } catch (error) {
            console.error("Update Exam Error:", error);
            alert("Server connection failed");
        }
    });


}



async function deleteExam(id) {

    if (!confirm("Are you sure you want to delete this exam?")) {
        return;
    }

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/exam/delete/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (response.ok) {
            alert("Exam deleted successfully!");
            loadAllExams();
        } else {
            alert("Unable to delete exam.");
        }

    } catch (error) {
        console.error("Delete Exam Error:", error);
        alert("Server connection failed");
    }
}



const cancelExamEdit = document.getElementById("cancelExamEdit");

if (cancelExamEdit) {
    cancelExamEdit.addEventListener("click", function () {
        document.getElementById("editExamModal").hidden = true;
    });
}





/* ==========================================
   ATTENDANCE MANAGEMENT
========================================== */

// GET USER ROLE AND TOKEN
function getAttendanceRole() {
    return (localStorage.getItem("role") || "")
        .replace("ROLE_", "")
        .toUpperCase();
}


// ==========================================
// SHOW SECTIONS BASED ON USER ROLE
// ==========================================

function setupAttendancePage() {

    const role = getAttendanceRole();

    const markCard = document.getElementById("markAttendanceCard");
    const allCard = document.getElementById("allAttendanceCard");
    const myCard = document.getElementById("myAttendanceCard");

    if (role === "ADMIN") {

        if (markCard) markCard.style.display = "block";
        if (allCard) allCard.style.display = "block";
        if (myCard) myCard.style.display = "none";

        loadAttendanceStudents();
        loadAttendanceSubjects();
        loadAllAttendance();

    } 
    else if (role === "STUDENT") {

        if (markCard) markCard.style.display = "none";
        if (allCard) allCard.style.display = "none";
        if (myCard) myCard.style.display = "block";

        loadMyAttendance();

    }
}


// ==========================================
// LOAD STUDENTS FOR ADMIN DROPDOWN
// ==========================================

async function loadAttendanceStudents() {

    const dropdown = document.getElementById("attendanceStudent");

    if (!dropdown) return;

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/studentDetails/readstud",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            dropdown.innerHTML =
                `<option value="">Unable to load students</option>`;
            return;
        }

        const students = await response.json();

        dropdown.innerHTML =
            `<option value="">Select Student</option>`;

        students.forEach(student => {

            if (!student.login || !student.login.id) return;

            const option = document.createElement("option");

            // Login ID is required by Attendance API
            option.value = student.login.id;

            option.textContent =
                student.name + " (" + student.email + ")";

            dropdown.appendChild(option);

        });

    } catch (error) {

        console.error("Attendance Student Error:", error);

    }
}


// ==========================================
// LOAD SUBJECTS FOR ADMIN DROPDOWN
// ==========================================

async function loadAttendanceSubjects() {

    const dropdown = document.getElementById("attendanceSubject");

    if (!dropdown) return;

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Subjects/read",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {
            dropdown.innerHTML =
                `<option value="">Unable to load subjects</option>`;
            return;
        }

        const subjects = await response.json();

        dropdown.innerHTML =
            `<option value="">Select Subject</option>`;

        subjects.forEach(subject => {

            const option = document.createElement("option");

            option.value = subject.subjectId;

            option.textContent =
                subject.subjectName + " (" + subject.subjectCode + ")";

            dropdown.appendChild(option);

        });

    } catch (error) {

        console.error("Attendance Subject Error:", error);

    }
}


// ==========================================
// MARK / SAVE ATTENDANCE
// ==========================================

const markAttendanceForm =
    document.getElementById("markAttendanceForm");

if (markAttendanceForm) {

    markAttendanceForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const studentId =
            document.getElementById("attendanceStudent").value;

        const subjectId =
            document.getElementById("attendanceSubject").value;

        const attendanceDate =
            document.getElementById("attendanceDate").value;

        const status =
            document.getElementById("attendanceStatus").value;

        const token = localStorage.getItem("token");

        if (!studentId || !subjectId || !attendanceDate || !status) {
            alert("Please fill all attendance fields.");
            return;
        }

        try {

            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/attendance/mark/${studentId}/${subjectId}`,
                {
                    method: "POST",
                    headers: {
                        "Authorization": "Bearer " + token,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        attendanceDate: attendanceDate,
                        status: status
                    })
                }
            );

            const result = await response.text();

            if (response.ok) {

                alert(result);

                markAttendanceForm.reset();

                // Refresh records after saving
                loadAllAttendance();

            } else {

                alert("Attendance Error: " + result);

            }

        } catch (error) {

            console.error("Attendance Save Error:", error);
            alert("Server connection failed.");

        }

    });

}


// ==========================================
// LOAD ALL ATTENDANCE RECORDS - ADMIN
// ==========================================

async function loadAllAttendance() {

    const tableBody =
        document.getElementById("attendanceTableBody");

    if (!tableBody) return;

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/attendance/read",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {

            tableBody.innerHTML =
                `<tr><td colspan="5">Unable to load attendance.</td></tr>`;

            return;
        }

        const attendanceList = await response.json();

        tableBody.innerHTML = "";

        if (attendanceList.length === 0) {

            tableBody.innerHTML =
                `<tr><td colspan="5">No attendance records found.</td></tr>`;

            return;
        }

        attendanceList.forEach(attendance => {

            const row = document.createElement("tr");

            const values = [
                attendance.attendanceId,
                attendance.login?.email,
                attendance.subject?.subjectName,
                attendance.attendanceDate,
                attendance.status
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            tableBody.appendChild(row);

        });

    } catch (error) {

        console.error("Attendance Loading Error:", error);

        tableBody.innerHTML =
            `<tr><td colspan="5">Server connection failed.</td></tr>`;

    }
}


// ==========================================
// LOAD STUDENT ATTENDANCE AND PERCENTAGE
// ==========================================

async function loadMyAttendance() {

    const tableBody =
        document.getElementById("myAttendanceTableBody");

    const percentageElement =
        document.getElementById("attendancePercentage");

    if (!tableBody || !percentageElement) return;

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/attendance/myAttendance",
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        if (!response.ok) {

            tableBody.innerHTML =
                `<tr><td colspan="3">Unable to load your attendance.</td></tr>`;

            return;
        }

        const attendanceList = await response.json();

        tableBody.innerHTML = "";

        if (attendanceList.length === 0) {

            tableBody.innerHTML =
                `<tr><td colspan="3">No attendance records found.</td></tr>`;

            percentageElement.textContent =
                "Attendance Percentage: 0.00%";

            return;
        }

        let presentCount = 0;

        attendanceList.forEach(attendance => {

            if (attendance.status === "PRESENT") {
                presentCount++;
            }

            const row = document.createElement("tr");

            const values = [
                attendance.subject?.subjectName,
                attendance.attendanceDate,
                attendance.status
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "";

                row.appendChild(cell);

            });

            tableBody.appendChild(row);

        });

        const totalClasses = attendanceList.length;

        const percentage =
            (presentCount / totalClasses) * 100;

        percentageElement.textContent =
            `Attendance Percentage: ${percentage.toFixed(2)}%`;

    } catch (error) {

        console.error("My Attendance Error:", error);

        tableBody.innerHTML =
            `<tr><td colspan="3">Server connection failed.</td></tr>`;

    }
}


// ==========================================
// INITIALIZE ATTENDANCE PAGE
// ==========================================

if (document.getElementById("markAttendanceCard")) {
    setupAttendancePage();
}




// ================= RESULTS MODULE =================

// ================= RESULTS MODULE =================

const addResultCard = document.getElementById("addResultCard");
const allResultsCard = document.getElementById("allResultsCard");
const myCGPACard = document.getElementById("myCGPACard");
const myResultsCard = document.getElementById("myResultsCard");

function setupResultsPage() {

    if (!addResultCard) return;

    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "")
        .toUpperCase();

    if (role === "ADMIN") {

        addResultCard.style.display = "block";
        allResultsCard.style.display = "block";
        myCGPACard.style.display = "none";
        myResultsCard.style.display = "none";

        loadResultStudents();
        loadResultSubjects();
        loadAllResults();

    } else if (role === "STUDENT") {

        addResultCard.style.display = "none";
        allResultsCard.style.display = "none";
        myCGPACard.style.display = "block";
        myResultsCard.style.display = "block";

        loadMyResults();
        loadMyCGPA();
    }
}


// LOAD STUDENTS DROPDOWN

async function loadResultStudents() {

    const dropdown = document.getElementById("resultStudent");
    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/studentDetails/readstud",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const students = await response.json();

        dropdown.innerHTML = '<option value="">Select Student</option>';

        students.forEach(student => {

            const option = document.createElement("option");

            option.value = student.login.id;
            option.textContent = `${student.name} - ${student.email}`;

            dropdown.appendChild(option);
        });

    } catch (error) {

        console.error("Student loading error:", error);
        alert("Unable to load students: " + error.message);
    }
}


// LOAD SUBJECTS DROPDOWN

async function loadResultSubjects() {

    const dropdown = document.getElementById("resultSubject");
    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Subjects/read",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const subjects = await response.json();

        dropdown.innerHTML = '<option value="">Select Subject</option>';

        subjects.forEach(subject => {

            const option = document.createElement("option");

            option.value = subject.subjectId;
            option.textContent =
                `${subject.subjectName} - ${subject.subjectCode}`;

            dropdown.appendChild(option);
        });

    } catch (error) {

        console.error("Subject loading error:", error);
        alert("Unable to load subjects: " + error.message);
    }
}


// ADD RESULT

const addResultForm = document.getElementById("addResultForm");

if (addResultForm) {

    addResultForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const studentId =
            document.getElementById("resultStudent").value;

        const subjectId =
            document.getElementById("resultSubject").value;

        const mark =
            Number(document.getElementById("resultMark").value);

        const examType =
            document.getElementById("resultExamType").value;

        const examName =
            document.getElementById("resultExamName").value;

        const token = localStorage.getItem("token");

        try {

            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/Results/add/${studentId}/${subjectId}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        mark: mark,
                        examType: examType,
                        examName: examName
                    })
                }
            );

            const result = await response.text();

            if (!response.ok) {
                throw new Error(result);
            }

            if (result.toLowerCase().includes("successfully")) {

                alert("Result added successfully!");

                addResultForm.reset();

                loadAllResults();

            } else {

                alert(result);
            }

        } catch (error) {

            console.error("Add result error:", error);
            alert("Unable to add result: " + error.message);
        }

    });
}


// ADMIN: LOAD ALL RESULTS

async function loadAllResults() {

    const tableBody =
        document.getElementById("allResultsTableBody");

    const token = localStorage.getItem("token");

    if (!tableBody) return;

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Results/read",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const results = await response.json();

        tableBody.innerHTML = "";

        results.forEach(result => {

            const row = document.createElement("tr");
row.innerHTML = `
    <td>${result.resultId}</td>
    <td>${result.login.email}</td>
    <td>${result.subject.subjectName}</td>
    <td>${result.mark}</td>
    <td>${result.totalMark}</td>
    <td>${result.percentage}%</td>
    <td>${result.examType}</td>
    <td>${result.examName}</td>
    <td>${result.result}</td>
    <td>
        <button onclick="deleteResult(${result.resultId})">
            Delete
        </button>
    </td>
`;

            tableBody.appendChild(row);
        });

    } catch (error) {

        console.error("Load results error:", error);
        alert("Unable to load results: " + error.message);
    }
}


// STUDENT: LOAD MY RESULTS

async function loadMyResults() {

    const tableBody =
        document.getElementById("myResultsTableBody");

    const token = localStorage.getItem("token");

    if (!tableBody) return;

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Results/myResults",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const results = await response.json();

        tableBody.innerHTML = "";

        results.forEach(result => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${result.subject.subjectName}</td>
                <td>${result.mark}</td>
                <td>${result.totalMark}</td>
                <td>${result.percentage}%</td>
                <td>${result.examType}</td>
                <td>${result.examName}</td>
                <td>${result.result}</td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {

        console.error("My results error:", error);
        alert("Unable to load your results: " + error.message);
    }
}


// STUDENT: LOAD MY CGPA

async function loadMyCGPA() {

    const cgpaElement = document.getElementById("myCGPA");

    const token = localStorage.getItem("token");

    if (!cgpaElement) return;

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/Results/myCGPA",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const cgpa = await response.json();

        cgpaElement.textContent = Number(cgpa).toFixed(2);

    } catch (error) {

        console.error("CGPA loading error:", error);
        cgpaElement.textContent = "Unable to load CGPA";
    }
}


setupResultsPage();

async function deleteResult(resultId) {

    if (!confirm("Are you sure you want to delete this result?")) {
        return;
    }

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/Results/delete/${resultId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Result deleted successfully!");
        loadAllResults();

    } catch (error) {
        console.error("Delete result error:", error);
        alert("Unable to delete result: " + error.message);
    }
}




// ================= FEE MANAGEMENT =================

const addFeeCard = document.getElementById("addFeeCard");
const allFeesCard = document.getElementById("allFeesCard");
const myFeesCard = document.getElementById("myFeesCard");

function getFeeRole() {
    return (localStorage.getItem("role") || "").replace("ROLE_", "").toUpperCase();
}

// Setup Fee Page
async function setupFeePage() {

    if (!addFeeCard) return;

    const role = getFeeRole();

    if (role === "ADMIN") {

        addFeeCard.style.display = "block";
        allFeesCard.style.display = "block";
        myFeesCard.style.display = "none";

        loadFeeStudents();
        loadAllFees();

    } else if (role === "STUDENT") {

        addFeeCard.style.display = "none";
        allFeesCard.style.display = "none";
        myFeesCard.style.display = "block";

        loadMyFees();

    } else {
        alert("Invalid user role. Please login again.");
    }
}


// Load Students into Admin Dropdown
async function loadFeeStudents() {

    const dropdown = document.getElementById("feeStudent");
    const token = localStorage.getItem("token");

    if (!dropdown) return;

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/studentDetails/readstud",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const students = await response.json();

        dropdown.innerHTML = '<option value="">Select Student</option>';

        students.forEach(student => {

            const option = document.createElement("option");

            option.value = student.login.id;
            option.textContent = `${student.name} - ${student.email}`;

            dropdown.appendChild(option);
        });

    } catch (error) {

        console.error("Load fee students error:", error);
        alert("Unable to load students: " + error.message);
    }
}


// Add Fee
const addFeeForm = document.getElementById("addFeeForm");

if (addFeeForm) {

    addFeeForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const studentId = document.getElementById("feeStudent").value;
        const totalFee = Number(document.getElementById("totalFee").value);
        const academicYear = document.getElementById("academicYear").value;
        const sem = Number(document.getElementById("feeSem").value);

        const token = localStorage.getItem("token");

        if (!studentId) {
            alert("Please select a student");
            return;
        }

        try {

            const response = await fetch(
                `https://niche-student-portal-backend.onrender.com/fee/add/${studentId}`,
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        totalFee: totalFee,
                        academicYear: academicYear,
                        sem: sem
                    })
                }
            );

            const message = await response.text();

            if (!response.ok) {
                throw new Error(message);
            }

            alert(message);

            addFeeForm.reset();

            loadAllFees();

        } catch (error) {

            console.error("Add fee error:", error);
            alert("Unable to add fee: " + error.message);
        }
    });
}


// Load All Fees - Admin
async function loadAllFees() {

    const tableBody = document.getElementById("allFeesTableBody");
    const token = localStorage.getItem("token");

    if (!tableBody) return;

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/fee/read",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const fees = await response.json();

        tableBody.innerHTML = "";

        fees.forEach(fee => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${fee.feeId}</td>
                <td>${fee.login.email}</td>
                <td>${fee.totalFee}</td>
                <td>${fee.paidAmount}</td>
                <td>${fee.pendingAmount}</td>
                <td>${fee.academicYear}</td>
                <td>${fee.sem}</td>
                <td>
           <button onclick="addPayment(${fee.feeId}, ${fee.pendingAmount})">Add Payment</button>
             <button onclick="updateFee(${fee.feeId}, ${fee.totalFee})">Update</button>
            <button onclick="deleteFee(${fee.feeId})">Delete</button>
                </td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {

        console.error("Load fees error:", error);
        alert("Unable to load fees: " + error.message);
    }
}


// Update Fee
async function updateFee(feeId, currentAmount) {

    const newAmount = prompt(
        "Enter new total fee:",
        currentAmount
    );

    if (newAmount === null) return;

    const totalFee = Number(newAmount);

    if (!Number.isFinite(totalFee) || totalFee <= 0) {
        alert("Enter a valid fee amount");
        return;
    }

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/fee/update/${feeId}`,
            {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
               body: JSON.stringify({
    totalFee: totalFee,
    academicYear: prompt("Enter academic year:"),
    sem: Number(prompt("Enter semester:"))
})
            }
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        alert(message);

        loadAllFees();

    } catch (error) {

        console.error("Update fee error:", error);
        alert("Unable to update fee: " + error.message);
    }
}


// Delete Fee
async function deleteFee(feeId) {

    if (!confirm("Are you sure you want to delete this fee?")) {
        return;
    }

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/fee/delete/${feeId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message);
        }

        alert(message);

        loadAllFees();

    } catch (error) {

        console.error("Delete fee error:", error);
        alert("Unable to delete fee: " + error.message);
    }
}


// Load My Fees - Student
async function loadMyFees() {

    const tableBody = document.getElementById("myFeesTableBody");
    const token = localStorage.getItem("token");

    if (!tableBody) return;

    try {

        const response = await fetch(
            "https://niche-student-portal-backend.onrender.com/fee/myFees",
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const fees = await response.json();

        tableBody.innerHTML = "";

        fees.forEach(fee => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${fee.feeId}</td>
                <td>${fee.totalFee}</td>
                <td>${fee.paidAmount}</td>
                <td>${fee.pendingAmount}</td>
                <td>${fee.academicYear}</td>
                <td>${fee.sem}</td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {

        console.error("My fees error:", error);
        alert("Unable to load your fees: " + error.message);
    }
}


// Initialize Fee Page
setupFeePage();


// Add Payment
async function addPayment(feeId, pendingAmount) {

    if (pendingAmount <= 0) {
        alert("No pending amount for this fee");
        return;
    }

    const amount = Number(prompt(
        `Enter payment amount (Pending: ${pendingAmount}):`
    ));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid payment amount");
        return;
    }

    if (amount > pendingAmount) {
        alert("Payment cannot exceed pending amount");
        return;
    }

    const paymentDate = prompt("Enter payment date (YYYY-MM-DD):");

    if (!paymentDate) return;

    const paymentMethod = prompt(
        "Enter payment method (Cash / UPI / Card / Bank Transfer):"
    );

    if (!paymentMethod) return;

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `https://niche-student-portal-backend.onrender.com/payment/add/${feeId}`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    amount: amount,
                    paymentDate: paymentDate,
                    paymentMethod: paymentMethod
                })
            }
        );

        const message = await response.text();

        if (!response.ok) throw new Error(message);

        alert(message);
        loadAllFees();

    } catch (error) {
        console.error("Add payment error:", error);
        alert("Unable to add payment: " + error.message);
    }
}




 // ================= STUDENT PAYMENT HISTORY =================


async function loadMyPayments() {

    const tableBody = document.getElementById("myPaymentsTableBody");
    if (!tableBody) return;

    const token = localStorage.getItem("token");
    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    const endpoint = role === "ADMIN"
        ? "https://niche-student-portal-backend.onrender.com/payment/read"
        : "https://niche-student-portal-backend.onrender.com/payment/myPayments";

    try {
        const response = await fetch(endpoint, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        const payments = await response.json();
        tableBody.innerHTML = "";

        if (payments.length === 0) {
            tableBody.innerHTML =
                `<tr><td colspan="7">No payment records found</td></tr>`;
            return;
        }

        payments.forEach(payment => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${payment.paymentId}</td>
                ${role === "ADMIN"
                    ? `<td>${payment.fee.login.email}</td>`
                    : ""}
                <td>${payment.fee.feeId}</td>
                <td>${payment.amount}</td>
                <td>${payment.paymentDate}</td>
                <td>${payment.paymentMethod}</td>
                <td>${payment.paymentStatus}</td>
            `;

            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error("Load payments error:", error);
        alert("Unable to load payments: " + error.message);
    }
}

loadMyPayments();



 // Attendance Page Sidebar
const adminAttendanceSidebar = document.getElementById("adminAttendanceSidebar");
const studentAttendanceSidebar = document.getElementById("studentAttendanceSidebar");

if (adminAttendanceSidebar && studentAttendanceSidebar) {

    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    if (role === "ADMIN") {
        adminAttendanceSidebar.style.display = "flex";
        studentAttendanceSidebar.style.display = "none";
    }
    else if (role === "STUDENT") {
        adminAttendanceSidebar.style.display = "none";
        studentAttendanceSidebar.style.display = "flex";
    }
}





 // Results Page Sidebar
const adminResultsSidebar = document.getElementById("adminResultsSidebar");
const studentResultsSidebar = document.getElementById("studentResultsSidebar");

if (adminResultsSidebar && studentResultsSidebar) {

    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    if (role === "ADMIN") {
        adminResultsSidebar.style.display = "flex";
        studentResultsSidebar.style.display = "none";
    }
    else if (role === "STUDENT") {
        adminResultsSidebar.style.display = "none";
        studentResultsSidebar.style.display = "flex";
    }
}


 // Subjects Page Sidebar
const adminSubjectsSidebar = document.getElementById("adminSubjectsSidebar");
const studentSubjectsSidebar = document.getElementById("studentSubjectsSidebar");

if (adminSubjectsSidebar && studentSubjectsSidebar) {

    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    if (role === "ADMIN") {
        adminSubjectsSidebar.style.display = "flex";
        studentSubjectsSidebar.style.display = "none";
    }
    else if (role === "STUDENT") {
        adminSubjectsSidebar.style.display = "none";
        studentSubjectsSidebar.style.display = "flex";
    }
}



 // Exam Page Sidebar
const adminExamSidebar = document.getElementById("adminExamSidebar");
const studentExamSidebar = document.getElementById("studentExamSidebar");

if (adminExamSidebar && studentExamSidebar) {

    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    if (role === "ADMIN") {
        adminExamSidebar.style.display = "flex";
        studentExamSidebar.style.display = "none";
    }
    else if (role === "STUDENT") {
        adminExamSidebar.style.display = "none";
        studentExamSidebar.style.display = "flex";
    }
}



 // Fee Page Sidebar
const adminFeeSidebar = document.getElementById("adminFeeSidebar");
const studentFeeSidebar = document.getElementById("studentFeeSidebar");

if (adminFeeSidebar && studentFeeSidebar) {

    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    if (role === "ADMIN") {
        adminFeeSidebar.style.display = "flex";
        studentFeeSidebar.style.display = "none";
    }
    else if (role === "STUDENT") {
        adminFeeSidebar.style.display = "none";
        studentFeeSidebar.style.display = "flex";
    }
}



 // Payment Page Sidebar
const adminPaymentSidebar = document.getElementById("adminPaymentSidebar");
const studentPaymentSidebar = document.getElementById("studentPaymentSidebar");

if (adminPaymentSidebar && studentPaymentSidebar) {
    const role = (localStorage.getItem("role") || "")
        .replace("ROLE_", "").toUpperCase();

    if (role === "ADMIN") {
        adminPaymentSidebar.style.display = "flex";
        studentPaymentSidebar.style.display = "none";
    } else if (role === "STUDENT") {
        adminPaymentSidebar.style.display = "none";
        studentPaymentSidebar.style.display = "flex";
    }
}


const examRole = (localStorage.getItem("role") || "")
    .replace("ROLE_", "")
    .toUpperCase();

const adminAddExamSection = document.getElementById("adminAddExamSection");

if (examRole === "STUDENT" && adminAddExamSection) {
    adminAddExamSection.style.display = "none";
}