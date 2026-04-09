import { Component } from '@angular/core';
import { SolicitudService } from '../../services/solicitud';
import { Solicitud } from '../../models/solicitud';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-solicitudes',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './solicitudes.html',
  styleUrl: './solicitudes.css',
})
export class Solicitudes {

  employeeId: string = '';
  status: string = '';
  solicitudes: Solicitud[] = [];
  errorMessage: string = '';

  nuevo: any = {
  employeeId: '',
  type: 'VACACIONES',
  startDate: '',
  endDate: '',
  reason: ''
  };

  constructor(private service: SolicitudService) {}

  buscar() {
    this.errorMessage = '';
    this.solicitudes = [];

    if (!this.employeeId || this.employeeId.trim() === '') {
      this.errorMessage = 'Debe ingresar un employeeId';
      return;
    }

    this.service.getSolicitudes(this.employeeId.trim(), this.status)
      .subscribe({
        next: (response: any) => {
          console.log('Respuesta backend:', response);
          this.solicitudes = response.content ?? [];
        },
        error: (error) => {
          console.error('Error backend:', error);
          this.errorMessage = error?.error?.message || 'Ocurrió un error al consultar solicitudes';
        }
      });
  }

  crear() {
    this.service.createSolicitud(this.nuevo)
      .subscribe({
        next: () => {
          alert('Solicitud creada');
          this.buscar(); // 🔥 refresca lista
        },
        error: (err) => {
          alert(err.error?.message || 'Error al crear');
        }
      });
  }


  decision(id: number, status: string) {
    this.service.decision(id, {
      status: status,
      decisionComment: 'OK'
    }).subscribe(() => {
      this.buscar();
    });
  }

}