import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class Store {
  
  private apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  sellProduct(id: number, qty: number): Observable<any> {
  return this.http.post(`${this.apiUrl}/${id}/sell`, { quantity: qty });
  }

  orderProduct(id: number, qty: number): Observable<any> {
  return this.http.post(`${this.apiUrl}/${id}/order`, { quantity: qty });
  }

  getMetrics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/metrics`);
  }
}
