import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-cards',
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})


export class Cards implements OnInit, OnChanges {
 // openCard: boolean = false;
  @Input() numbers: number[] = [];
  flippedCards: boolean[] = [];
  hoverTimeouts: any[] = [];

  ngOnInit() {
    this.flippedCards = new Array(this.numbers.length).fill(false);
    this.hoverTimeouts = new Array(this.numbers.length).fill(null);
  }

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

  toggleFlip(index: number) {
    this.flippedCards[index] = !this.flippedCards[index];
  }

  flipCard(index: number) {
    if (!this.flippedCards[index]) {
      this.flippedCards[index] = true;
    }
  }

  

}
