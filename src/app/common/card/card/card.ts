import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input('data') data: any;
  @Output('out') out = new EventEmitter<number>();

  myfun(): void {
    this.out.emit(1);
  }
}
