import { Component, computed, ElementRef, input, output, signal, ViewChild } from '@angular/core';

@Component({
  selector: 'app-csv-uploader',
  imports: [],
  templateUrl: './csv-uploader.component.html',
})
export class CsvUploader {

  disabled = input<boolean>(false);
  upload = output<File>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private _selectedFile = signal<File | null>(null);
  selectedFile = this._selectedFile.asReadonly();

  private _localError = signal<string | null>(null);
  localError = this._localError.asReadonly();

  fileName = signal<string>('');
  error = signal<string | null>(null);

  onFileInput(event: Event) {
    this._localError.set(null);

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    if(!file) {
      this._selectedFile.set(null);
      return;
    }
    if (!file.name.toLowerCase().endsWith('.csv')) {
      this._selectedFile.set(null);
      this._localError.set('El archivo debe ser .csv');
      return;
    }
    this._selectedFile.set(file);
    this.fileName.set(file?.name ?? '');
  }

  submit() {
    const f = this._selectedFile();
    if (!f) return;
    this.upload.emit(f);
    setTimeout(() => this.reset(), 300);
  }

  reset() {
    this._selectedFile.set(null);
    this.fileName.set('');
    if (this.fileInput?.nativeElement)
      this.fileInput.nativeElement.value = '';
  }

}
