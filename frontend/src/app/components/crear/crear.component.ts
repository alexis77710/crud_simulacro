import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { UploadService } from '../../services/upload.service';

@Component({
  selector: 'app-crear',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crear.component.html',
  providers: [ProductoService, UploadService],
  styleUrls: ['./crear.component.css']
})
export class CrearComponent {
  // Objeto genérico (cámbiale los campos si es necesario)
  public objeto: any = { nombre: '', descripcion: '', imagen: '' }; 
  public archivos: any;
  public status: string = ''; // Para el mensaje de éxito/error

  constructor(
    private _productoService: ProductoService,
    private _uploadService: UploadService
  ){}

  onFile(e: any) { this.archivos = e.target.files; }

  onSubmit(form: any) {
   this._productoService.save(this.objeto).subscribe(
      response => {
        if(response.producto) {
            
            // Subida de imagen
            if(this.archivos){
                this._uploadService.makeFileRequest(
                    'http://localhost:3700/api/upload/' + response.producto._id,
                    [], this.archivos, 'imagen'
                ).then((result:any) => {
                    this.status = 'success'; // ¡Éxito con imagen!
                    form.reset();
                });
            } else {
                this.status = 'success'; // ¡Éxito sin imagen!
                form.reset();
            }
            
        } else {
            this.status = 'failed';
        }
      },
      error => {
          console.log(error);
          this.status = 'failed';
      }
    );
  }
}