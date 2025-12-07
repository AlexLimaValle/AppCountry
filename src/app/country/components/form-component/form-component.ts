import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-component',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form-component.html',
  styles: ``,
})
export class FormComponent {
    @Output()
    public nameSearch = new EventEmitter<string>();

    private fb = inject(FormBuilder);
    
    public formGroup:FormGroup = this.fb.group({
      buscador:['']
    })

    public submitAction(){
      const nameCountry = this.getFormTypes('buscador').value;
      this.nameSearch.emit(nameCountry);
    }

    public resetAction(){
      this.formGroup.get('buscador')?.reset();
    }

    public getFormTypes(name:string){
      return this.formGroup.get(name) as FormControl;
    }

    public prevent(event: Event) {
      event.preventDefault();
    }

}
