import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgForm } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { catchError } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { SorteoDataService } from '../../services/sorteo-data.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-sorteo',
  imports: [CommonModule, FormsModule, RouterLink],
  standalone: true,
  templateUrl: './sorteo.html',
  styleUrl: './sorteo.css',
})



export class Sorteo implements OnInit {

 

  desde: number = 1;
  hasta: number = 0;
  numerosAElegir: number = 0;
  numerosSelecionados: number[] = [] ;

  itemId: number = 1; 

  puedes_ser_lo_que_quieras_ser = [
    5,12,20,23,27,31,34,36,37,52,61,66,76,89,97,111,121,126,135,137,142,158,167,173,176,178,179,40, 91, 100
  ];

 

  exclusionLists: Map<number, number[]> = new Map();

  constructor(private route: ActivatedRoute, private router: Router, private sorteoDataService: SorteoDataService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.itemId = +params.get('itemId')! || 1;
      // Establecer valor por defecto para 'hasta' basado en itemId
      if (this.itemId === 1) {
        this.hasta = 179; // Virtualsoft
      } else if (this.itemId === 2) {
        this.hasta = 37; // Cuota media
      }
      const prevSorteados = this.sorteoDataService.getSorteadosAcumulados(this.itemId);
      this.exclusionLists.set(this.itemId, [...this.puedes_ser_lo_que_quieras_ser, ...prevSorteados]);
    });
  }

  onSubmit(form: NgForm) {
    if(form.valid){
      const values = form.value;
      console.log('Formulario enviado con los siguientes valores:', values);
      console.log('Propiedades del componente - desde:', this.desde, 'hasta:', this.hasta, 'numerosAElegir:', this.numerosAElegir);
      
      // metodo de eleccion aleatoria
      this.numerosSelecionados = this.generarNumeros(this.desde, this.hasta, this.numerosAElegir);

      // Agregar números sorteados a la lista de exclusión para evitar repeticiones
      const currentExclusions = this.exclusionLists.get(this.itemId)!;
      currentExclusions.push(...this.numerosSelecionados);

      // Agregar a sorteados acumulados en servicio
      this.sorteoDataService.addSorteados(this.itemId, this.numerosSelecionados);
      console.log(`Números sorteados acumulados para el ítem ${this.itemId} \n Lista: \n`, this.sorteoDataService.getSorteadosAcumulados(this.itemId));

      // Guardar números en el servicio
      this.sorteoDataService.setNumbers(this.itemId, this.numerosSelecionados);
      // Navegar al video
      this.router.navigate(['/video', this.itemId]);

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
      let numeros: number[] = [];
      for (let i = desde; i <= hasta; i++) {
        numeros.push(i);
      }

      //**** funcion puedes ser lo que quieras ser
       const currentExclusions = this.exclusionLists.get(this.itemId) || [];
       numeros = numeros.filter(num => !currentExclusions.includes(num));


      // Aplicar algoritmo Fisher–Yates Shuffle  (baraja )
      for (let i = numeros.length - 1; i > 0; i--) {
        const j = this.numAleatorios(i+1);
        [numeros[i], numeros[j]] = [numeros[j], numeros[i]]; // Intercambio
      }

      // toma solo los primeros resultados del arreglo ya barajado.
      return numeros.slice(0, cantidad);
      
  }

  // Genera un número entero aleatorio criptográficamente seguro entre 0 y (max - 1),
  // utilizando la API nativa 'crypto.getRandomValues' en lugar de Math.random() para mayor fiabilidad.
  numAleatorios(max: number): number{
    const array = new Uint32Array(1);
   
     crypto.getRandomValues(array);
     return Math.floor(array[0] / (0xffffffff + 1) * max);
  }

}
 