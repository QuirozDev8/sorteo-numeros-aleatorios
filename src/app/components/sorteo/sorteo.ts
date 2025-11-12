import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgForm } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { catchError } from 'rxjs';


@Component({
  selector: 'app-sorteo',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './sorteo.html',
  styleUrl: './sorteo.css',
})



export class Sorteo {
  desde: number = 1;
  hasta: number = 0;
  numerosAElegir: number = 0;
  numerosSelecionados: number[] = [] ;

  @Output() sorteoCompleted = new EventEmitter<number[]>();

  onSubmit(form: NgForm) {
    if(form.valid){
      const values = form.value;
      console.log('Formulario enviado con los siguientes valores:', values);
      console.log('Propiedades del componente - desde:', this.desde, 'hasta:', this.hasta, 'numerosAElegir:', this.numerosAElegir);
      // metodo de eleccion aleatoria
      this.numerosSelecionados = this.generarNumeros(this.desde, this.hasta, this.numerosAElegir);
      this.sorteoCompleted.emit(this.numerosSelecionados);

    }
  }

  generarNumeros(desde: number, hasta: number, cantidad: number): number[] {
     
    // Validaciones básicas
    if(cantidad <= 0){
      alert("La cantidad de números a elegir debe ser mayor a 0.")
      throw new Error("La cantidad de números a elegir debe ser mayor a 0.");
    }  
    
    if (desde > hasta) {
        alert("El valor 'desde' no puede ser mayor que 'hasta'.")
        throw new Error("El valor 'desde' no puede ser mayor que 'hasta'.");
      }

      const rango = hasta - desde + 1;
      if (cantidad > rango) {
        alert("La cantidad de números a elegir no puede ser mayor que el rango disponible.")
        throw new Error("La cantidad de números a elegir no puede ser mayor que el rango disponible.");
      }

      // Crear arreglo con todos los números dentro del rango
      const numeros: number[] = [];
      for (let i = desde; i <= hasta; i++) {
        numeros.push(i);
      }

      // Aplicar Fisher–Yates Shuffle
      for (let i = numeros.length - 1; i > 0; i--) {
        const j = this.numAleatorios(i+1);
        [numeros[i], numeros[j]] = [numeros[j], numeros[i]]; // Intercambio
      }

      // Retornar solo la cantidad solicitada
      return numeros.slice(0, cantidad);
  }

 
  numAleatorios(max: number): number{
    const array = new Uint32Array(1);
   
     crypto.getRandomValues(array);
     return Math.floor(array[0] / (0xffffffff + 1) * max);
  }
}
 