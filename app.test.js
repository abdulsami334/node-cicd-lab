const test = require('node:test');
const assert = require('node:assert');
const { getStudentInfo, getGrade } = require('./app');

// Test Case 1: Verify student ID
test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.id, 102);
});

// Test Case 2: Verify student name
test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.name, 'Sara Khan');
});

// Test Case 3: Verify student course
test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.course, 'Computer Science');
});

// Test Case 4: Verify student semester
test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.semester, 6);
});

// Task 1: getGrade test cases
test('Marks 85 should return grade A', () => {
    assert.strictEqual(getGrade(85), 'A');
});

test('Marks 75 should return grade B', () => {
    assert.strictEqual(getGrade(75), 'B');
});

test('Marks 65 should return grade C', () => {
    assert.strictEqual(getGrade(65), 'C');
});

test('Marks 55 should return grade D', () => {
    assert.strictEqual(getGrade(55), 'D');
});

test('Marks 40 should return grade F', () => {
    assert.strictEqual(getGrade(40), 'F');
});

test('Boundary: marks 80 should return grade A', () => {
    assert.strictEqual(getGrade(80), 'A');
});

test('Boundary: marks 79 should return grade B', () => {
    assert.strictEqual(getGrade(79), 'B');
});
