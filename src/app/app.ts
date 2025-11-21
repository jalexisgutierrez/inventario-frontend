import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Main } from './features/store/pages/main/main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Main],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('inventario-fronted');
}
