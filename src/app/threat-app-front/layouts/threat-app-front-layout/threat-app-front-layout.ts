import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from "../../../shared/components/navbar.component/navbar.component.js";
import { FooterComponent } from "../../../shared/components/footer.component/footer.component";

@Component({
  selector: 'app-threat-app-front-layout',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './threat-app-front-layout.html',
})
export class ThreatAppFrontLayout {
  private readonly router = inject(Router);
}
