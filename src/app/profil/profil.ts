import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class ProfilComponent {
  nom = 'Ouedraogo';
  prenom = 'Abiezer';
  age = 22;
  profession = 'Étudiant en développement web';
  img = '/img/profil.avif';
  description = 'Passionné par le web, je découvre Angular pas à pas.';
}