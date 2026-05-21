import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-get-users',
  standalone: true,
  imports: [HttpClientModule,RouterModule],
  templateUrl: './get-users.component.html',
  styleUrl: './get-users.component.css'
})
export class GetUsersComponent {
  constructor(private http:HttpClient,private router:Router){}
  userList :any = []
  ngOnInit(): void {
    this.http.get('http://localhost:3000/users')
    .subscribe((res:any)=>{
      console.log(res)
      this.userList = [...res]
    })
  }
  onDivClick(data:any){
    console.log(data)
    this.router.navigate(['form',data.id])
  }
}
