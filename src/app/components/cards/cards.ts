import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-cards',
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})


export class Cards implements OnChanges {
  openCard: boolean = false;
  @Input() numbers: number[] = [];
  unoColors: string[] = ['#cb0323', '#007bff', '#ffc107', '#28a745']; // Rojo, Azul, Amarillo, Verde
  flippedCards: boolean[] = [];
  hoverTimeouts: any[] = [];

  ngOnChanges() {
    this.flippedCards = new Array(this.numbers.length).fill(false);
    this.hoverTimeouts = new Array(this.numbers.length).fill(null);
  }

  // efecto hover solo si
  onMouseEnter(index: number) {
    if (!this.flippedCards[index] && !this.hoverTimeouts[index]) {
      this.hoverTimeouts[index] = setTimeout(() => {
        this.flipCard(index);
        this.hoverTimeouts[index] = null;
      }, 1000);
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
