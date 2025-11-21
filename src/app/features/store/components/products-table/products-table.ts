import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '../../services/store';
import { Product } from '../../models/product';

@Component({
  selector: 'app-products-table',
  standalone: true,  
  imports: [CommonModule],
  templateUrl: './products-table.html',
  styleUrl: './products-table.scss',
})
export class ProductsTable implements OnInit{
  products: Product[] = [];

  constructor(private storeService: Store) {}

  ngOnInit(): void {
    this.storeService.getProducts().subscribe({
      next: (data) => this.products = data,
      error: () => alert('Error cargando productos')
    });
  }
}
