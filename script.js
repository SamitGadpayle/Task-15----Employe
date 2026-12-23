// ===== DOM Elements =====

const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.getElementById("employeeTable");

const searchInput = document.getElementById("searchInput");
const filterDepartment = document.getElementById("filterDepartment");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

const empId = document.getElementById("empId");
const empName = document.getElementById("empName");
const empEmail = document.getElementById("empEmail");
const empPhone = document.getElementById("empPhone");
const empDepartment = document.getElementById("empDepartment");
const empDesignation = document.getElementById("empDesignation");
const empSalary = document.getElementById("empSalary");
const empDate = document.getElementById("empDate");

// ===== Load Employee Data =====

let employees = JSON.parse(
    localStorage.getItem("employees")
) || [];

let editingId = null;

// ===== Save Data =====

function saveEmployees() {
    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );
}

// ===== Add or Update Employee =====

employeeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const employee = {
        id: empId.value.trim(),
        name: empName.value.trim(),
        email: empEmail.value.trim(),
        phone: empPhone.value.trim(),
        department: empDepartment.value,
        designation: empDesignation.value.trim(),
        salary: Number(empSalary.value),
        date: empDate.value
    };

    if (!employee.id || !employee.name ||
        !employee.designation || !employee.phone) {
        alert("Please enter valid employee details.");
        return;
    }

    // Update Existing Employee

    if (editingId !== null) {

        const index = employees.findIndex(
            emp => emp.id === editingId
        );

        if (index !== -1) {
            employees[index] = employee;
        }

        alert("Employee updated successfully!");

    } else {

        // Check Duplicate Employee ID

        const existingEmployee = employees.some(
            emp => emp.id.toLowerCase() === employee.id.toLowerCase()
        );

        if (existingEmployee) {
            alert("Employee ID already exists!");
            return;
        }

        // Add New Employee

        employees.push(employee);

        alert("Employee added successfully!");
    }

    saveEmployees();
    resetForm();
    displayEmployees();
});

// ===== Display Employee Records =====

function displayEmployees() {

    const searchText = searchInput.value.toLowerCase();
    const department = filterDepartment.value;

    employeeTable.innerHTML = "";

    const filteredEmployees = employees.filter(emp => {

        const matchesSearch =
            emp.name.toLowerCase().includes(searchText) ||
            emp.id.toLowerCase().includes(searchText) ||
            emp.department.toLowerCase().includes(searchText) ||
            emp.email.toLowerCase().includes(searchText);

        const matchesDepartment =
            department === "" ||
            emp.department === department;

        return matchesSearch && matchesDepartment;
    });

    // Empty Records

    if (filteredEmployees.length === 0) {

        employeeTable.innerHTML = `
            <tr>
                <td colspan="9" class="empty-message">
                    No employee records found.
                </td>
            </tr>
        `;
    }

    // Display Employees

    filteredEmployees.forEach(emp => {

        const row = document.createElement("tr");

        const values = [
            emp.id,
            emp.name,
            emp.email,
            emp.phone,
            emp.department,
            emp.designation,
            "₹" + emp.salary.toLocaleString("en-IN"),
            emp.date
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);
        });

        // Action Buttons

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.innerHTML =
            '<i class="fa-solid fa-pen"></i> Edit';

        editButton.addEventListener("click", function() {
            editEmployee(emp.id);
        });

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.innerHTML =
            '<i class="fa-solid fa-trash"></i> Delete';

        deleteButton.addEventListener("click", function() {
            deleteEmployee(emp.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        employeeTable.appendChild(row);
    });

    updateDashboard();
}

// ===== Edit Employee =====

function editEmployee(id) {

    const employee = employees.find(
        emp => emp.id === id
    );

    if (!employee) return;

    empId.value = employee.id;
    empName.value = employee.name;
    empEmail.value = employee.email;
    empPhone.value = employee.phone;
    empDepartment.value = employee.department;
    empDesignation.value = employee.designation;
    empSalary.value = employee.salary;
    empDate.value = employee.date;

    editingId = id;

    empId.readOnly = true;

    formTitle.textContent = "Update Employee";

    submitBtn.innerHTML =
        '<i class="fa-solid fa-floppy-disk"></i> Update Employee';

    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ===== Delete Employee =====

function deleteEmployee(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (confirmation) {

        employees = employees.filter(
            emp => emp.id !== id
        );

        if (editingId === id) {
            resetForm();
        }

        saveEmployees();
        displayEmployees();

        alert("Employee deleted successfully!");
    }
}

// ===== Reset Form =====

function resetForm() {

    employeeForm.reset();

    editingId = null;

    empId.readOnly = false;

    formTitle.textContent = "Add Employee";

    submitBtn.innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Employee';

    cancelBtn.hidden = true;
}

// ===== Cancel Update =====

cancelBtn.addEventListener("click", function() {
    resetForm();
});

// ===== Dashboard Statistics =====

function updateDashboard() {

    document.getElementById("totalEmployees").textContent =
        employees.length;

    const departments = new Set(
        employees.map(emp => emp.department)
    );

    document.getElementById("totalDepartments").textContent =
        departments.size;
}

// ===== Search Employee =====

searchInput.addEventListener("input", function() {
    displayEmployees();
});

// ===== Filter Department =====

filterDepartment.addEventListener("change", function() {
    displayEmployees();
});

// ===== Initial Display =====

displayEmployees();