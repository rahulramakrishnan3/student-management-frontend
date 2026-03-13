import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { ChangePassword } from './auth/change-password/change-password';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { StudentList } from './students/student-list/student-list';
import { StudentForm } from './students/student-form/student-form';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'students', pathMatch: 'full' },
      { path: 'students', component: StudentList },
      { path: 'students/new', component: StudentForm },
      { path: 'students/:id/edit', component: StudentForm },
      { path: 'change-password', component: ChangePassword }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
