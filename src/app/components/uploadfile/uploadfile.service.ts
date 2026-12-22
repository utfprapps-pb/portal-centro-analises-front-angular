import { HttpClient, HttpEvent } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';

import { Attachment } from './model/attachment.model';


@Injectable({
    providedIn: 'root'
})
export class UploadfileService {

    constructor(
        private http: HttpClient,
    ) { }


    /** Envia o arquivo para a API, que grava no RustFS na pasta do usuário logado. */
    public postFile(file: File): Observable<HttpEvent<any>> {
        const formData = new FormData();
        formData.append('file', file, file.name);
        return this.http.post<HttpEvent<any>>('/files/upload', formData, {
            observe: 'events',
            reportProgress: true
        });
    }

    /**
     * Busca o arquivo pela API (com o token) e devolve uma URL blob: local.
     * O bucket do RustFS é privado; o navegador não recebe URL do storage.
     * Quem chama deve liberar a URL com URL.revokeObjectURL.
     */
    public getObjectUrl(attachment: Attachment): Promise<string> {
        const path = `/files/${encodeURIComponent(attachment.bucket)}/${encodeURIComponent(attachment.fileHash)}`;
        return firstValueFrom(this.http.get(path, { responseType: 'blob' }))
            .then(blob => URL.createObjectURL(blob));
    }

}
