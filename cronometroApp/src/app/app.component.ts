import { Component } from '@angular/core';
import { CronometroComponent } from './cronometro/cronometro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CronometroComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'cronometroApp';
}
