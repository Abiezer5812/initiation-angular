import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-accueil',
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  nom = 'Ouedraogo';
  prenom = 'Abiezer';
  age = 22;
  profession = 'Étudiant en développement web';
  presentation = 'Je découvre Angular et je construis mes premières applications.';
}