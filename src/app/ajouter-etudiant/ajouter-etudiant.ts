import { Component, inject } from '@angular/core';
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
  private service = inject(EtudiantService);

  filieres = ['Informatique', 'Mathematique', 'Gestion'];

  nom: string = '';
  prenom: string = '';
  filiere: string = '';
  erreur: string = '';
  recherche: string = '';

  get etudiants() {
    return this.service.getEtudiants();
  }

  get etudiantsFiltres() {
    const mot = this.recherche.trim().toLowerCase();
    return this.etudiants.filter(e =>
      e.nom.toLowerCase().includes(mot) ||
      e.prenom.toLowerCase().includes(mot)
    );
  }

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

    this.service.ajouter({
      nom: this.nom.trim(),
      prenom: this.prenom.trim(),
      filiere: this.filiere
    });

    this.nom = '';
    this.prenom = '';
    this.filiere = '';
    this.erreur = '';
  }

  supprimer(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet étudiant ?')) {
      this.service.supprimer(id);
    }
  }
}