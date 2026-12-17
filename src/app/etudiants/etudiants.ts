import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Etudiant, EtudiantService } from '../etudiant.service';

@Component({
  selector: 'app-etudiants',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.css',
})
export class Etudiants {
  recherche = '';

  constructor(readonly etudiantService: EtudiantService) {}

  get etudiantsFiltres(): Etudiant[] {
    const mot = this.recherche.trim().toLowerCase();
    return this.etudiantService.getEtudiants().filter((etudiant) =>
      etudiant.nom.toLowerCase().includes(mot) ||
      etudiant.prenom.toLowerCase().includes(mot)
    );
  }

  supprimer(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet étudiant ?')) {
      this.etudiantService.supprimer(id);
    }
  }
}
