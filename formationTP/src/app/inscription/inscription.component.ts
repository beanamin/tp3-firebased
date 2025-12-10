import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, FormsModule, FormBuilder, AbstractControl, ValidationErrors } from '@angular/forms';
import { formations } from '../formation';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InscriptionComponent implements OnInit{
  profileForm = new FormGroup({
    firstname: new FormControl('', [Validators.required, Validators.minLength(3), Validators.pattern('[^0-9]*')]),
    lastname: new FormControl('', [Validators.required, Validators.minLength(3), Validators.pattern('[^0-9]*')]),
    email: new FormControl('', [Validators.required, Validators.email]),
    emailConfirm: new FormControl('', [Validators.required, checkEmail]),
    addresse: new FormControl('', Validators.required),
    numCivique: new FormControl('', [Validators.required, Validators.pattern('[0-9]*')]),
    Rue: new FormControl('', [Validators.required, Validators.minLength(10)]),
    Ville: new FormControl('', [Validators.required, Validators.minLength(5)]),
    codePost: new FormControl('', [Validators.required, Validators.pattern('[0-9|A-Z]{3} [0-9|A-Z]{3}')]),
    Zip: new FormControl('', [Validators.required, Validators.pattern('[0-9]*'), Validators.maxLength(5), Validators.minLength(5)]),
  });
  paysForm:FormGroup;
  payserror:boolean = false;

  etatForm:FormGroup;
  etaterror:boolean = false;
  
  provinceForm:FormGroup;
  provinceError:boolean = false;
  
  formations = formations;
  
  formationselect:any [] = [];
  formClicked:boolean = false;

  insurance = true;

  constructor(builder: FormBuilder) {
    this.paysForm = builder.group({
      pays:String
    });
    this.etatForm = builder.group({
      etat: String
    });
    this.provinceForm = builder.group({
      province: String
    });
  }

  
  
  

  lis(){
    this.payserror=false;
    console.log(this.paysForm.value.pays);
  }

  eta(){
    this.etaterror = false;
    console.log(this.etatForm.value.etat)
  }

  prov(){
    this.provinceError = false;
    console.log(this.provinceForm.value.province)
  }

  onCheckChange(e:Event){
      if (this.formationselect.includes(e.target)){
        this.formationselect.splice(this.formationselect.indexOf(e.target), 1);
      }else{
        this.formationselect.push(e.target);
      }
      if(this.formClicked == false){
        this.formClicked = true;
      }
  }

  onSubmit() {
    this.profileForm.markAllAsTouched();
    this.formClicked = true;
    if (this.paysForm.value.pays == null){
      this.payserror=true;
      return
    }
    console.log(this.provinceForm.value.province)
    if (this.etatForm.value.etat == String && this.paysForm.value.pays == "USA"){
      this.etaterror=true;
      return
    }
    if (this.provinceForm.value.province == String && (this.paysForm.value.pays == "Canada" || this.insurance)){
      this.provinceError = true;
      return
    }
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
      alert(this.profileForm.value);
      this.profileForm.reset();
    }
  }

  ngOnInit(): void {
       this.paysForm.value.pays = "Canada"
  }
  change(){
    this.insurance = false;
  }


  
}
export function checkEmail(control: AbstractControl<string>): ValidationErrors | null {
    const controlValue = control.value;
    if((document.getElementById('email') as HTMLInputElement)?.value == controlValue){
      // input is valid
      return null;
    }else{
      let errors:ValidationErrors = {'checkEmail': true};
      return errors;
    }
  }
