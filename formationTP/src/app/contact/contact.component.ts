import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  profileForm = new FormGroup({
      firstname: new FormControl('', [Validators.required, Validators.minLength(2), Validators.pattern('[^0-9]*')]),
      lastname: new FormControl('', [Validators.required, Validators.minLength(2), Validators.pattern('[^0-9]*')]),
      email: new FormControl('', [Validators.required, Validators.email]),
      message: new FormControl('', [Validators.required, Validators.minLength(5)]),
    });
  nom='';
  courriel='';
  message='';

  makealert() {
    alert(this.nom);
  }

  onSubmit() {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
      alert(this.profileForm.value);
      this.profileForm.reset();
    }
  }
}
