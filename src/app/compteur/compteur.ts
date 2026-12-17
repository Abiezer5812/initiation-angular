import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-compteur',
  styleUrl: './compteur.css',
  templateUrl: './compteur.html',
})
export class Compteur {
  compteur = signal(0);

  augmenter() {
    this.compteur.update((value) => value + 1);
  }

  diminuer() {
    this.compteur.update((value) => Math.max(0, value - 1));
  }

  reinitialiser() {
    this.compteur.set(0);
  }
}
