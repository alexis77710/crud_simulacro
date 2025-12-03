
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UploadService {

    constructor() { }

    // Este es el método mágico que copias
    makeFileRequest(url: string, params: Array<string>, files: Array<File>, name: string) {
        
        return new Promise(function (resolve, reject) {
            
            var formData: any = new FormData();
            var xhr = new XMLHttpRequest(); // El famoso AJAX viejo

            // Recorrer los archivos y pegarlos al formulario virtual
            for (var i = 0; i < files.length; i++) {
                formData.append(name, files[i], files[i].name);
            }

            // Escuchar cambios en la petición
            xhr.onreadystatechange = function () {
                if (xhr.readyState == 4) { // 4 significa "Terminado"
                    if (xhr.status == 200) {
                        // Éxito: Devolvemos la respuesta parseada a JSON
                        resolve(JSON.parse(xhr.response));
                    } else {
                        // Fallo
                        reject(xhr.response);
                    }
                }
            }

            // Abrir conexión y enviar
            xhr.open('POST', url, true);
            xhr.send(formData);
        });
    }
}

