import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
 title = 'registration_form';
 registerForm!:FormGroup
  constructor(){

  }

  ngOnInit(): void {
    this.createForm();
    this.setConfirmpassword();
   
    this.account['confirmPassword'].valueChanges.subscribe(confirmpasswordvalue=>{
          let passwordvalue=this.account['password'].value;
          if(passwordvalue===confirmpasswordvalue){
            this.account['confirmPassword'].setErrors(null);
          }else{
            this.account['confirmPassword'].setErrors({
              passwordMatch:'password and confirmpassword should be same'
            })
          }
    })
  }
 
  createForm(){
    this.registerForm=new FormGroup({
      personalInfo:new FormGroup({
        firstname:new FormControl(null,[Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
        ]),
        lastname:new FormControl(null,[Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50)
        ]),
        phone:new FormControl(null,[Validators.required,
         Validators.pattern(/^[6-9]\d{9}$/)
        ])
      }),
 
      account:new FormGroup({
        email:new FormControl(null,[Validators.required,
          Validators.pattern( /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]),

        password:new FormControl(null,[Validators.required,
          Validators.minLength(8)]),

        confirmPassword:new FormControl({
          value:null,
          disabled:true
        })
      }),

      profile:new FormGroup({
        bio:new FormControl(null,[Validators.required,
          Validators.maxLength(200)]),

        website:new FormControl(null,[Validators.required,
          Validators.pattern(/^(https?:\/\/)?([\w\-]+\.)+[a-zA-Z]{2,}(\/.*)?$/)])
      })

    })
  }

  Onadd(){
    if(this.registerForm.invalid){
      this.registerForm.markAllAsTouched();
    }else{
     console.log(this.registerForm.value);
    }
  }

  get personalInfo(){
    return (this.registerForm.get('personalInfo') as FormGroup).controls
  }


  get account(){
    return (this.registerForm.get('account') as FormGroup).controls
  }

  get profile(){
    return (this.registerForm.get('profile') as FormGroup).controls
  }
  setConfirmpassword(){
     this.account['password'].valueChanges.subscribe(()=>{
      if(this.account['password'].valid){
        this.account['confirmPassword'].enable();
      }else{
        this.account['confirmPassword'].reset();
        this.account['confirmPassword'].disable();
      }
    })
  }
}
