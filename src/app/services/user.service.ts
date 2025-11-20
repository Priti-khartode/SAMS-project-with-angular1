import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  getAllUser(): Observable<any> {
    const apiUrl = 'http://localhost:8091/user/get-all-user';
    return this.http.get(apiUrl);
  }

}
