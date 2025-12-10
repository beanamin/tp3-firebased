import { Component, OnInit } from '@angular/core';
import { formations } from '../formation';
import { RouterLink } from "@angular/router";
import { ActivatedRoute } from '@angular/router';
import { FormationServiceService } from '../services/formation-service.service';

@Component({
  selector: 'app-formations-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './formations-details.component.html',
  styleUrl: './formations-details.component.css'
})
export class FormationsDetailsComponent implements OnInit{
  constructor( private route: ActivatedRoute) {}
  formation: any;
  ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  this.formation = FormationServiceService.prototype.getFormationDetails(Number(id));
  }

}
