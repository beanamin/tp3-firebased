import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { formations } from './formation';
import { FormsModule} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterLink, MatButtonModule, MatToolbarModule, MatIconModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css', '/node_modules/bootstrap/dist/css/bootstrap.min.css'],
})
export class AppComponent {
  title = 'formationTP';
  vue = 'bienvenu'; // bienvenu, apropos, listeformation, detailsformation, contact
  formation = formations[0];
  
  changerFormation(id: number) {
    this.formation = formations[id - 1];
    this.vue = 'detailsformation';
  }
}
