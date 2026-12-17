import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EtudiantService } from '../etudiant.service';

@Component({
  selector: 'app-ajouter-etudiant',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './ajouter-etudiant.html',
  styleUrl: './ajouter-etudiant.css'
})
export class AjouterEtudiant {
  filieres = ['Informatique', 'Mathematique', 'Gestion'];

  nom: string = '';
  prenom: string = '';
  filiere: string = '';
  erreur: string = '';

  constructor(private readonly etudiantService: EtudiantService) {}

  ajouter() {
    if (!this.nom.trim()) {
      this.erreur = 'Le nom est obligatoire';
      return;
    }

    if (!this.prenom.trim()) {
      this.erreur = 'Le prénom est obligatoire';
      return;
    }

    if (!this.filiere) {
      this.erreur = 'La filière est obligatoire';
      return;
    }

    this.etudiantService.ajouter({
      nom: this.nom.trim(),
      prenom: this.prenom.trim(),
      filiere: this.filiere,
    });

    this.nom = '';
    this.prenom = '';
    this.filiere = '';
    this.erreur = '';
  }
}