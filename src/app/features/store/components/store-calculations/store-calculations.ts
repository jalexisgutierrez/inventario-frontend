import { Component, OnInit } from '@angular/core';
import { Store } from '../../services/store';

@Component({
  selector: 'app-store-calculations',
  imports: [],
  templateUrl: './store-calculations.html',
  styleUrl: './store-calculations.scss',
})
export class StoreCalculations {

   metrics: any = {};

  constructor(private storeService: Store) {}

  ngOnInit(): void {
    this.loadMetrics();
  }

  loadMetrics() {
    this.storeService.getMetrics().subscribe({
      next: data => this.metrics = data,
      error: () => alert('Error cargando métricas')
    });
  }
}
