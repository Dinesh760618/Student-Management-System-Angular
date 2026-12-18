import { Component , output, input,effect} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-student-form',
  styleUrl: './student-form.css',
  templateUrl: './student-form.html',
})
export class StudentForm {
  name ='';
  department = '';
  year = '';

  studentAdded = output<{
    name: string;
    department: string;
    year: string;
  }>();

  // addStudent(): void{
  //   this.studentAdded.emit({
  //     name: this.name,
  //     department: this.department,
  //     year: this.year
  //   })

    // this.name = '';
    // this.department = '';
    // this.year = '';
  // }

// to edit

   studentUpdated = output<{
  name: string;
  department: string;
  year: string;
}>();

  addStudent(): void{
    const student={
      name: this.name,
      department: this.department,
      year: this.year
    };

    if(this.studentToEdit()){
      this.studentUpdated.emit(student);
    }
    else{
      this.studentAdded.emit(student);
    }
    this.name="";
    this.department='';
    this.year='';
  }

  studentToEdit = input<{
  name: string;
  department: string;
  year: string;
} | null>(null);

constructor() {
  effect(() => {
    const student = this.studentToEdit();

    if (student) {
      this.name = student.name;
      this.department = student.department;
      this.year = student.year;
    }
  });
}


}
