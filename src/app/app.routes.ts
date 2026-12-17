import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Compteur } from './compteur/compteur';
import { ProfilComponent } from './profil/profil';
import { MotDePasse } from './mot-de-passe/mot-de-passe';
import { Moyenne } from './moyenne/moyenne';
import { AjouterEtudiant } from './ajouter-etudiant/ajouter-etudiant';
import { Etudiants } from './etudiants/etudiants';
import { Apropos } from './apropos/apropos';

export const routes: Routes = [
  { path: '', component: Accueil, pathMatch: 'full' },
  { path: 'etudiants', component: Etudiants },
  { path: 'ajouter-etudiant', component: AjouterEtudiant },
  { path: 'profil', component: ProfilComponent },
  { path: 'apropos', component: Apropos },
  { path: 'produits', redirectTo: 'moyenne', pathMatch: 'full' },
  { path: 'compteur', component: Compteur },
  { path: 'mot-de-passe', component: MotDePasse },
  { path: 'moyenne', component: Moyenne },
  { path: '**', redirectTo: '' },
];