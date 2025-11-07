import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-cards',
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})




export class Cards {
  openCard: boolean = false;
  numbers: number[] = Array.from({ length: 20 }, (_, i) => i + 1);
  unoColors: string[] = ['#cb0323', '#007bff', '#ffc107', '#28a745']; // Rojo, Azul, Amarillo, Verde
  flippedCards: boolean[] = new Array(20).fill(false);
  hoverTimeouts: any[] = new Array(20).fill(null);

  // efecto hover solo si 
  onMouseEnter(index: number) {
    if (!this.flippedCards[index] && !this.hoverTimeouts[index]) {
      this.hoverTimeouts[index] = setTimeout(() => {
        this.flipCard(index);
        this.hoverTimeouts[index] = null;
      }, 2000);
    }
  }

  onMouseLeave(index: number) {
    if (this.hoverTimeouts[index]) {
      clearTimeout(this.hoverTimeouts[index]);
      this.hoverTimeouts[index] = null;
    }
  }

  flipCard(index: number) {
    if (!this.flippedCards[index]) {
      this.flippedCards[index] = true;
    }
  }

  getFrontColor(index: number): string {
    return this.unoColors[index % this.unoColors.length];
  }
}
