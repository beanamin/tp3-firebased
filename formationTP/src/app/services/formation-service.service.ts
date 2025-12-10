import { Injectable } from '@angular/core';
import { formations } from '../formation';

@Injectable({
  providedIn: 'root'
})
export class FormationServiceService {

  constructor() { }
  getFormations() {
    return formations.map(formation => ({id: formation.id, nom: formation.nom, description: formation.description}));
  }
  getformationById(id: number) {
    return {nom: formations[id].nom, description: formations[id].description};
  }
  getFormationDetails(id: number) {
    return formations[id];
  }
}