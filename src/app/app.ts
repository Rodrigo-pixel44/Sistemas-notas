import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CalculoMediaComponent } from './calculo-media/calculo-media'; // <-- Adicione esta linha

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CalculoMediaComponent], // <-- Adicione aqui
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'sistema-notas';
}