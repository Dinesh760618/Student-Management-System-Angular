import { Component } from '@angular/core';
import { Student } from '../student/student';
import { StudentForm } from '../student-form/student-form';

@Component({
  imports: [Student,StudentForm],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students {
  // students: {
  //   name: string,
  //   department: string,
  //   year: string
  // }[]=[
  //   {
  //     name: 'Dinesh',
  //     department: 'ECE',
  //     year: 'Final Year'
  //   },
  //   {
  //     name: 'Pradeepa',
  //     department: 'CSE',
  //     year: 'Final Year'
  //   },
  //   {
  //     name: 'Poornima',
  //     department: 'CSE',
  //     year: 'Final Year'
  //   }
  // ];


  students: {
    name: string,
    department: string,
    year: string
  }[] = JSON.parse(localStorage.getItem('students') || 'null') || [
  {
    name: 'Dinesh',
    department: 'ECE',
    year: 'Final Year'
  },
  {
    name: 'Pradeepa',
    department: 'CSE',
    year: 'Final Year'
  }
];

  showStudentDetails(name: string): void{
    alert('Selected student: '+ name);
  }

  removeStudent(name: string): void{
    this.students = this.students.filter(stu => stu.name !== name);

    localStorage.setItem('students',JSON.stringify(this.students));

    alert("Student Removed Successfully!");
  }


  addStudent(student:{
    name: string;
    department: string;
    year: string;
  }): void {
    this.students.push(student);
    localStorage.setItem('students',JSON.stringify(this.students));
    alert("Student Added Successfully");
  }

  selectedStudent: {
  name: string;
  department: string;
  year: string;
} | null = null;

editstudent(student: {
  name: string;
  department: string;
  year: string;
}): void {
  this.selectedStudent = student;
}

updateStudent(updatedStudent: {
  name: string;
  department: string;
  year: string;
}): void {
  const index = this.students.findIndex(
    student => student.name === this.selectedStudent?.name
  );

  if (index !== -1) {
    this.students[index] = updatedStudent;
  }

  localStorage.setItem('students', JSON.stringify(this.students));

  this.selectedStudent = null;

  alert('Student updated successfully!');
}

}
