import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SorteoDataService {
  private data: { [key: number]: number[] } = {};
  private sorteadosAcumulados: { [key: number]: number[] } = {};

  setNumbers(itemId: number, numbers: number[]) {
    this.data[itemId] = numbers;
  }

  getNumbers(itemId: number): number[] {
    return this.data[itemId] || [];
  }

  addSorteados(itemId: number, numbers: number[]) {
    if (!this.sorteadosAcumulados[itemId]) {
      this.sorteadosAcumulados[itemId] = [];
    }
    this.sorteadosAcumulados[itemId].push(...numbers);
  }

  getSorteadosAcumulados(itemId: number): number[] {
    return this.sorteadosAcumulados[itemId] || [];
  }
}