import { Injectable } from '@angular/core';

export interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  filiere: string;
}

@Injectable({ providedIn: 'root' })
export class EtudiantService {
  etudiants: Etudiant[] = [
    { id: 1, nom: 'Ouedraogo', prenom: 'Awa', filiere: 'Informatique' },
    { id: 2, nom: 'Sawadogo', prenom: 'Issa', filiere: 'Mathematique' },
    { id: 3, nom: 'Kabore', prenom: 'Fatou', filiere: 'Informatique' },
    { id: 4, nom: 'Traore', prenom: 'Moussa', filiere: 'Gestion' },
    { id: 5, nom: 'Zongo', prenom: 'Aminata', filiere: 'Mathematique' }
  ];

  getEtudiants() {
    return this.etudiants;
  }

  ajouter(nouveau: { nom: string; prenom: string; filiere: string }) {
    const id = this.etudiants.length
      ? Math.max(...this.etudiants.map(e => e.id)) + 1
      : 1;

    this.etudiants.push({
      id: id,
      nom: nouveau.nom,
      prenom: nouveau.prenom,
      filiere: nouveau.filiere
    });
  }

  supprimer(id: number) {
    this.etudiants = this.etudiants.filter(e => e.id !== id);
  }
}