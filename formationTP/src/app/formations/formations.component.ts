import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { formations } from '../formation';
import { FormationServiceService } from '../services/formation-service.service';

@Component({
  selector: 'app-formations',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './formations.component.html',
  styleUrl: './formations.component.css'
})
export class FormationsComponent {
  formations = FormationServiceService.prototype.getFormations();
}
