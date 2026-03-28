let students = [
    {
        id: 1,
        name: "Ana",
        grade: 18,
        age: 20,
        email: "ana@gmail.com",
        phone: "999999999",
        enrollmentNumber: "2024001",
        course: "Software",
        year: 2,
        subjects: ["Algoritmos"],
        gpa: 3.5,
        status: "Activo",
        admissionDate: "2023-01-01"
    }
];

function getAll() {
    return students;
}

function getById(id) {
    return students.find(s => s.id === id);
}

function create(student) {
    if (
        !student.name ||
        !student.email ||
        !student.course ||
        !student.phone
    ) {
        return {
            error: "Los campos nombre, email, curso y teléfono son obligatorios"
        };
    }

    student.id = students.length + 1;
    students.push(student);

    return student;
}

function update(id, updateData) {
    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
        students[index] = {
            ...students[index],
            ...updateData
        };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}

function listByStatus(status) {
    return students.filter(s => s.status === status);
}

function listByGrade(minGpa) {
    return students.filter(s => s.gpa >= minGpa);
}

module.exports = { 
    getAll, 
    getById, 
    create, 
    update, 
    remove,
    listByStatus,
    listByGrade
};