import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn:'root'
})

export class UsersService{
    constructor(private http:HttpClient){

    }
    baseUrl = "https://localhost:7193";

    getUsers(){
       return this.http.get(`${this.baseUrl}/api/User/users`);
    }
}