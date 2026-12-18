import { Component, input, output } from '@angular/core';
@Component({
  imports: [],
  selector: 'app-student',
  styleUrl: './student.css',
  templateUrl: './student.html',
})
export class Student {
  name = input('Unknown');
  department = input('Not assigned');
  year = input('Not assigned');

  detailsClicked = output<string>();

  showDetails(): void{
    this.detailsClicked.emit(this.name());
    // alert(' selected student '+this.name());
  }

  removeRequested = output<string>();

  removeStudent(): void{
    this.removeRequested.emit(this.name());
  }

  editRequested = output<{
    name: string;
    department: string;
    year: string;
  }>();

  editStudent(): void{
    this.editRequested.emit({
      name: this.name(),
      department: this.department(),
      year: this.year()
    });
  }

  
}
