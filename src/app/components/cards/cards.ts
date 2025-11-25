import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SorteoDataService } from '../../services/sorteo-data.service';




@Component({
  selector: 'app-cards',
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})


export class Cards implements OnInit {
  // openCard: boolean = false;
  numbers: number[] = [];
  itemId: number = 1;
  flippedCards: boolean[] = [];
  hoverTimeouts: any[] = [];

  constructor(private route: ActivatedRoute, private router: Router, private sorteoDataService: SorteoDataService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.itemId = +params.get('itemId')! || 1;
      this.numbers = this.sorteoDataService.getNumbers(this.itemId);
      this.flippedCards = new Array(this.numbers.length).fill(false);
      this.hoverTimeouts = new Array(this.numbers.length).fill(null);
    });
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
