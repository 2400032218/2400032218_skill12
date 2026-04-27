package com.klef.fsad.skill12.service;

import com.klef.fsad.skill12.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    private final List<Student> students = new ArrayList<>();

    public StudentService() {
        students.add(new Student(1, "Sahasra", "sahasra@gmail.com", "CSE"));
        students.add(new Student(2, "Anjali", "anjali@gmail.com", "ECE"));
        students.add(new Student(3, "Rahul", "rahul@gmail.com", "AIML"));
        students.add(new Student(4, "Priya", "priya@gmail.com", "Data Science"));
        students.add(new Student(5, "Kiran", "kiran@gmail.com", "IT"));
    }

    public List<Student> getAllStudents() {
        return students;
    }

    public Student addStudent(Student student) {
        students.add(student);
        return student;
    }

    public Optional<Student> getStudentById(int id) {
        return students.stream()
                .filter(student -> student.getId() == id)
                .findFirst();
    }

    public Optional<Student> updateStudent(int id, Student updatedStudent) {
        Optional<Student> existingStudent = getStudentById(id);

        if (existingStudent.isPresent()) {
            Student student = existingStudent.get();
            student.setName(updatedStudent.getName());
            student.setEmail(updatedStudent.getEmail());
            student.setCourse(updatedStudent.getCourse());
            return Optional.of(student);
        }

        return Optional.empty();
    }

    public boolean deleteStudent(int id) {
        return students.removeIf(student -> student.getId() == id);
    }
}
