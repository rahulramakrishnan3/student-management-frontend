import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Student } from './student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      subject: 'Mathematics',
      class: 'Class A',
      photoUrl: 'https://via.placeholder.com/50'
    }
  ];
  private nextId = 2;

  getStudents(): Observable<Student[]> {
    return of([...this.students]);
  }

  getStudent(id: number): Observable<Student | undefined> {
    return of(this.students.find(s => s.id === id));
  }

  addStudent(student: Student) {
    const newStudent = { ...student, id: this.nextId++ };
    this.students.push(newStudent);
  }

  updateStudent(id: number, updatedStudent: Student) {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students[index] = { ...updatedStudent, id };
    }
  }

  deleteStudent(id: number) {
    this.students = this.students.filter(s => s.id !== id);
  }
}
