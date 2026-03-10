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
          this.error.set('No se pudo conectar con el backend.');
        else if (status === 400)
          this.error.set('Csv invalido o datos incorrectos.')
        else if (status === 413)
          this.error.set('Archivo demasiado grande.')
        else if (status === 415)
          this.error.set('Formato no soportado. Asegúrate de enviar un CSV como multipart/form-data.');
        else
          this.error.set('Error procesando el archivo.')
      }
    })
  }
}
