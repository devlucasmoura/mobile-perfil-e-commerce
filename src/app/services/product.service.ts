import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = 'https://fakestoreapi.com/products';
  private productsCache: Product[] = [];

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    if (this.productsCache.length) {
      return of(this.productsCache);
    }

    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap(products => {
        this.productsCache = products;
      })
    );
  }
}
