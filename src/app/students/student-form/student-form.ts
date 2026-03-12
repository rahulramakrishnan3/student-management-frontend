import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../student.service';
import { Student, SUBJECTS, CLASSES } from '../student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {
  studentForm: FormGroup;
  isEditMode = false;
  studentId?: number;
  subjects = SUBJECTS;
  classes = CLASSES;
  photoPreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      subject: ['', Validators.required],
      class: ['', Validators.required],
      profilePhoto: [null]
    });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.studentId = +params['id'];
        this.loadStudent(this.studentId);
      }
    });
  }

  loadStudent(id: number) {
    this.studentService.getStudent(id).subscribe(student => {
      if (student) {
        this.studentForm.patchValue({
          name: student.name,
          email: student.email,
          phone: student.phone,
          subject: student.subject,
          class: student.class
        });
        if (student.photoUrl) {
          this.photoPreview = student.photoUrl;
        }
      }
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      
      const reader = new FileReader();
      reader.onload = () => {
        this.photoPreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removePhoto() {
    this.selectedFile = null;
    this.photoPreview = null;
    this.studentForm.get('profilePhoto')?.setValue(null);
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const studentData: Student = {
        ...this.studentForm.value,
        photoUrl: this.photoPreview as string
      };

      if (this.isEditMode && this.studentId) {
        this.studentService.updateStudent(this.studentId, studentData);
      } else {
        this.studentService.addStudent(studentData);
      }
      this.router.navigate(['/admin/students']);
    } else {
      Object.keys(this.studentForm.controls).forEach(key => {
        this.studentForm.get(key)?.markAsTouched();
      });
    }
  }
}
