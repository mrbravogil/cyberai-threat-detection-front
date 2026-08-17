import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { AuthService } from '../../../auth/services/auth.service';
import { CsvUploader } from '../csv-uploader.component/csv-uploader.component';
import { FlowsUploadService } from '../../../threat-app-front/services/flows-upload.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, CsvUploader],
  templateUrl: './footer.component.html',

})
export class FooterComponent {
  authService = inject(AuthService);
  private uploadFile = inject(FlowsUploadService);

  isSubmitting = signal(false);
  error = signal<string | null>(null);

  onUpload(file: File) {
    this.error.set(null);
    this.isSubmitting.set(true);

    this.uploadFile.uploadCsv(file)
    .subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.uploadFile.trigger();
      },
      error: (err) => {
        this.isSubmitting.set(false);
        
        const status = err?.status;

        if( status === 0)
          this.error.set('Could not connect to the backend.');
        else if (status === 400)
          this.error.set('Invalid CSV or incorrect data.')
        else if (status === 413)
          this.error.set('File too large.')
        else if (status === 415)
          this.error.set('Unsupported format. Make sure to send a CSV as multipart/form-data.');
        else
          this.error.set('Error processing the file.')
      }
    })
  }
}
