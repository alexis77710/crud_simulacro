import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductoService {
    url = 'http://localhost:3700/api/';

    constructor(private http: HttpClient) { }

    save(producto: any): Observable<any> {
        let headers = new HttpHeaders().set('Content-Type', 'application/json');
        return this.http.post(this.url + 'save', JSON.stringify(producto), {headers: headers});
    }
}
