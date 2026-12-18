import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Student } from './student/student'
import { Students } from './students/students';
export const routes: Routes = [
    {
        path: 'home', component : Home
    },
    {
        path: '',redirectTo: 'home',pathMatch: 'full'
    },
    {
        path: 'students', component: Students
    }
    
];
