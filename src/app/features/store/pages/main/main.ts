import { Component } from '@angular/core';
import { ProductsTable } from '../../components/products-table/products-table';
import { StoreOperations } from '../../components/store-operations/store-operations';
import { StoreCalculations } from '../../components/store-calculations/store-calculations';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    ProductsTable,
    StoreOperations,
    StoreCalculations,
  ],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main {

}
