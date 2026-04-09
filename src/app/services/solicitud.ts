import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Solicitud } from '../models/solicitud';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SolicitudService {

  private api = 'http://localhost:8081/api/requests';

  constructor(private http: HttpClient) {}

  //  LISTAR
 getSolicitudes(employeeId: string, status?: string): Observable<any> {
  let url = `${this.api}?employeeId=${employeeId}`;

  if (status && status.trim() !== '') {
    url += `&status=${status}`;
  }

  return this.http.get(url);
}

  //  CREAR
  createSolicitud(solicitud: Solicitud): Observable<Solicitud> {
    return this.http.post<Solicitud>(this.api, solicitud);
  }

  //  APROBAR / RECHAZAR
  decision(id: number, body: any): Observable<Solicitud> {
    return this.http.patch<Solicitud>(`${this.api}/${id}/decision`, body);
  }

  //  RESUMEN
  getSummary(employeeId: string, year: number): Observable<any> {
    return this.http.get(`${this.api}/summary?employeeId=${employeeId}&year=${year}`);
  }
}