import { Component } from '@angular/core';

@Component({
  selector: 'app-root', // Selector que conecta HTML con este componente
  templateUrl: './app.component.html', // Archivo de vista
  styleUrls: ['./app.component.css'] // Estilos
})
export class AppComponent {
  titulo = 'Mi primera app en Angular'; // Variable para interpolación
  mensaje = 'Bienvenido a mi proyecto usando Docker y Angular'; // Mensaje personalizado
}