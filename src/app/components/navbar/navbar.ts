import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true, // 👈 MUITO IMPORTANTE
  imports: [RouterModule], // 👈 pra funcionar routerLink
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {}