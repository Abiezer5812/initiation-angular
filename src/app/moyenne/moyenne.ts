import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-moyenne',
  styleUrl: './moyenne.css',
  templateUrl: './moyenne.html',
})
export class Moyenne {
  note1: any = null;
  note2: any = null;
  note3: any = null;

  estValide(note: any): boolean {
    return note !== null && !Number.isNaN(note) && note >= 0 && note <= 20;
  }

  get toutesValides(): boolean {
    return this.estValide(this.note1) && this.estValide(this.note2) && this.estValide(this.note3);
  }

  get moyenne(): number {
    return ((this.note1 ?? 0) + (this.note2 ?? 0) + (this.note3 ?? 0)) / 3;
  }
}