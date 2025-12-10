import { Component } from '@angular/core';
import { RouterLink, RouterModule } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: 'app-bienvenue',
  standalone: true,
  imports: [RouterLink, RouterModule, MatButtonModule],
  templateUrl: './bienvenue.component.html',
  styleUrl: './bienvenue.component.css'
})
export class BienvenueComponent {

}
