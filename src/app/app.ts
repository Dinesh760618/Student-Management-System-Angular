import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './student/student';
// import { Students } from './students/students';
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('student-management-system');
//   students: {
//   name: string;
//   department: string;
//   year: string;
// }[] = [
//   {
//       name: 'Dinesh',
//       department: 'ECE',
//       year: 'Final Year'
//     },
//     {
//       name: 'Ranjana',
//       department: 'ECE',
//       year: 'Second Year'
//     },
//     {
//       name: 'Dharshini',
//       department: 'CSE',
//       year: 'Final Year'
//     },
//     {
//       name: 'Varshashree',
//       department: 'CSE',
//       year: 'Final Year'
//     },
//     {
//       name: 'Varshashree',
//       department: 'CSE',
//       year: ''
//     }
// ];

  // students = [
    // {
    //   name: 'Dinesh',
    //   department: 'ECE',
    //   year: 'Final Year'
    // },
    // {
    //   name: 'Ranjana',
    //   department: 'ECE',
    //   year: 'Final Year'
    // },
    // {
    //   name: 'Dharshini',
    //   department: 'CSE',
    //   year: 'Final Year'
    // },
    // {
    //   name: 'Varshashree',
    //   department: 'CSE',
    //   year: 'Final Year'
    // },
    // {
    //   name: 'Varshashree',
    //   department: 'CSE',
    //   year: 'Final Year'
    // }
  // ]

}

