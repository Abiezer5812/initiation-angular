import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AjouterEtudiant } from '../ajouter-etudiant/ajouter-etudiant';
import { Etudiants } from './etudiants';

describe('Gestion des étudiants', () => {
  it('sépare le formulaire de la liste et partage les étudiants ajoutés', async () => {
    await TestBed.configureTestingModule({
      imports: [AjouterEtudiant, Etudiants],
      providers: [provideRouter([])],
    }).compileComponents();

    const ajout = TestBed.createComponent(AjouterEtudiant);
    const liste = TestBed.createComponent(Etudiants);

    ajout.componentInstance.nom = 'Diallo';
    ajout.componentInstance.prenom = 'Mariam';
    ajout.componentInstance.filiere = 'Gestion';
    ajout.componentInstance.ajouter();
    ajout.detectChanges();
    liste.detectChanges();

    expect(ajout.nativeElement.querySelector('.student-list')).toBeNull();
    expect(liste.nativeElement.querySelector('form')).toBeNull();
    expect(liste.nativeElement.textContent).toContain('Mariam Diallo');
  });
});
