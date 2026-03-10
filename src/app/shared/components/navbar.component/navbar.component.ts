import { Component, computed, inject } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',

})
export class NavbarComponent {
  authService = inject(AuthService);
  username = this.authService.logUser;
}
