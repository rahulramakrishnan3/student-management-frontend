import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  students: any[] = [];
  apiUrl = environment.apiUrl.replace('/api', '');

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe((data: any) => {
      this.students = data;
      console.log(this.students);
    });
  }

  deleteStudent(id?: string) {
    if (id && confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe(() => {
        this.loadStudents();
      });
    }
  }

  getProfileImageUrl(photoPath: string): string {
    return `${this.apiUrl}/${photoPath}`;
  }
}
