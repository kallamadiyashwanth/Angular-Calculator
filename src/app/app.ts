import { Component } from '@angular/core';
import { Calculator } from './Calculator-components/calculator';

@Component({
  selector: 'app-root',
  imports: [Calculator],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
