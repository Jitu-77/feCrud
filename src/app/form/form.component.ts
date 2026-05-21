import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [
    HttpClientModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {

  userForm!: FormGroup

  userId: any

  constructor(
    private http: HttpClient,
    private snap: ActivatedRoute,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {

    // ==================================
    // GET ROUTE PARAM
    // ==================================

    this.userId = this.snap.snapshot.paramMap.get('id')

    console.log(this.userId)

    // ==================================
    // FORM
    // ==================================

    this.userForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      nickName: [''],
      password: ['', [Validators.required, Validators.minLength(6)]]
    })

  }

  onSubmit() {

    if (this.userForm.invalid) {
      return
    }

    this.http.post(
      'http://localhost:3000/users',
      this.userForm.value
    )
    .subscribe((res) => {
      console.log(res)
      alert('User Created')
      this.userForm.reset()
    })

  }

}