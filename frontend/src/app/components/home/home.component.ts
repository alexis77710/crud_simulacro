import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importante para navegar

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink], // Importamos esto para usar [routerLink] en el HTML
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}