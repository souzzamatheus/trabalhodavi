import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, Navbar], // 👈 ESSA LINHA É A CHAVE
  templateUrl: './app.html'
})
export class AppComponent {}