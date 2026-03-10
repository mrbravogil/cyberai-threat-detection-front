import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators,  } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { AlertsService } from '../../services/alerts.service';
import { AlertResponse } from '../../interfaces/alerts';

@Component({
  selector: 'app-alert-card',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './alert-card.component.html'
  
})
export class AlertCardComponent {
  fb = inject(FormBuilder);
  private alerSvc = inject(AlertsService);
  hasError = signal(false);
  isPosting = signal(false);
  router = inject(Router);

  authService = inject(AuthService);

  @Output() alertCreated = new EventEmitter<AlertResponse>();

  alertForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(6)]],
    details: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.alertForm.invalid){
      this.hasError.set(true);
      setTimeout(() =>  {
        this.hasError.set(false);
      }, 2000);
      return;
    }
    const name = (this.alertForm.value.name ?? '').trim();
    const details = (this.alertForm.value.details ?? '').trim();

    if(!name || !details){
      this.hasError.set(true);
      return;
    }

    this.isPosting.set(true);

    this.alerSvc.createAlert(name, details)
      .subscribe({
        next: (created) => {
          this.alertForm.reset();
          this.isPosting.set(false);
          this.alertCreated.emit(created);
        },
        error: () => {
          this.isPosting.set(false);
          this.hasError.set(true);
        }
      })
  }

}
