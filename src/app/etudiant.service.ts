import { Injectable, signal } from '@angular/core';

export interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  filiere: string;
}

@Injectable({ providedIn: 'root' })
export class EtudiantService {
  private readonly liste = signal<Etudiant[]>([
    { id: 1, nom: 'Ouedraogo', prenom: 'Awa', filiere: 'Informatique' },
    { id: 2, nom: 'Sawadogo', prenom: 'Issa', filiere: 'Mathematique' },
    { id: 3, nom: 'Kabore', prenom: 'Fatou', filiere: 'Informatique' },
    { id: 4, nom: 'Traore', prenom: 'Moussa', filiere: 'Gestion' },
    { id: 5, nom: 'Zongo', prenom: 'Aminata', filiere: 'Mathematique' },
  ]);

  readonly etudiants = this.liste.asReadonly();

  ajouter(etudiant: Omit<Etudiant, 'id'>): void {
    const id = this.liste().reduce((maximum, item) => Math.max(maximum, item.id), 0) + 1;
    this.liste.update((items) => [...items, { ...etudiant, id }]);
  }

  supprimer(id: number): void {
    this.liste.update((items) => items.filter((etudiant) => etudiant.id !== id));
  }
}
