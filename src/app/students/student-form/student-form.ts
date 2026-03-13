import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';
import { MasterService } from '../../services/master';
import { environment } from '../../../environments/environment';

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
  studentId?: string;
  subjects: any[] = [];
  classes: any[] = [];
  photoPreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;
  apiUrl = environment.apiUrl.replace('/api', '');

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private masterService: MasterService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      subject_id: ['', Validators.required],
      class_id: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadMasterData();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.studentId = params['id'];
        this.loadStudent(this.studentId!);
      }
    });
  }

  loadMasterData() {
    this.masterService.getSubjects().subscribe((data: any) => {
      this.subjects = data;
    });
    this.masterService.getClasses().subscribe((data: any) => {
      this.classes = data;
    });
  }

  loadStudent(id: string) {
    this.studentService.getStudent(id).subscribe((student: any) => {
      if (student) {
        this.studentForm.patchValue({
          name: student.name,
          email: student.email,
          phone: student.phone,
          subject_id: student.subject_id?._id,
          class_id: student.class_id?._id
        });
        if (student.profile_photo) {
          this.photoPreview = `${this.apiUrl}/${student.profile_photo}`;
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
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const formData = new FormData();
      formData.append('name', this.studentForm.get('name')?.value);
      formData.append('email', this.studentForm.get('email')?.value);
      formData.append('phone', this.studentForm.get('phone')?.value);
      formData.append('subject_id', this.studentForm.get('subject_id')?.value);
      formData.append('class_id', this.studentForm.get('class_id')?.value);
      
      if (this.selectedFile) {
        formData.append('profile_photo', this.selectedFile);
      }

      if (this.isEditMode && this.studentId) {
        this.studentService.updateStudent(this.studentId, formData).subscribe({
          next: () => this.router.navigate(['/admin/students']),
          error: (err) => console.error(err)
        });
      } else {
        this.studentService.createStudent(formData).subscribe({
          next: () => this.router.navigate(['/admin/students']),
          error: (err) => alert(err.error?.msg || 'Error creating student')
        });
      }
    } else {
      Object.keys(this.studentForm.controls).forEach(key => {
        this.studentForm.get(key)?.markAsTouched();
      });
    }
  }
}
