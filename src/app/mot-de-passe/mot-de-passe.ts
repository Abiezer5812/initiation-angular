import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-mot-de-passe',
  styleUrl: './mot-de-passe.css',
  templateUrl: './mot-de-passe.html',
})
export class MotDePasse {
  afficher = false;
  motDePasse = '';

  afficherMasquer() {
    this.afficher = !this.afficher;
  }
}
