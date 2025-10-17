import { Component, signal,  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatCheckboxModule,
    MatButtonModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,

})
export class App {
  protected readonly title = signal('reactive_form');
  registrationForm!: FormGroup;
  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.registrationForm = new FormGroup(
      {
        username: new FormControl('', Validators.required),
        emailAddress: new FormControl(null, [
          Validators.required,
          Validators.email
        ]),
        gender: new FormControl('', Validators.required),
        country: new FormControl('India', Validators.required),
        password: new FormControl('', [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$')
        ])
        ,
        isValidInformation: new FormControl(false, Validators.requiredTrue),
      })
  }
  onSubmit() {
    console.log(this.registrationForm);
    console.log(this.registrationForm.value);
    console.log(this.registrationForm.value.username);
  }
}
