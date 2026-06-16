import { Component, OnInit } from '@angular/core';
import { UsersService } from '../Services/Users.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-component',
  imports: [CommonModule],
  templateUrl: './users-component.html',
  styleUrl: './users-component.scss',
})
export class UsersComponent implements OnInit {
  constructor(private userservice:UsersService){

  }
  usersList: any[] = [];
  ngOnInit(){
     this.getUsers();
  }
   getUsers(){
    this.userservice.getUsers().subscribe((repsonse:any)=>{
        this.usersList = repsonse;
     })
   }
}
