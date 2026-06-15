import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { FormsModule } from '@angular/forms';

interface Meta {
  id: number;
  nombre: string;
  descripcion: string;  
  icono: string;
  ahorrado: number;
  objetivo: number;
  fechaMeta: string;
}

@Component({
  selector: 'app-metas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    ProgressBarModule,
    DialogModule,
    InputTextModule,
    InputNumberModule
  ],
  templateUrl: './metas.component.html',
  styleUrls: ['./metas.component.scss']
})
export class MetasComponent {

  mostrarDialog: boolean = false;

  nuevaMeta: Partial<Meta> = {
    nombre: '',
    descripcion: '',
    icono: 'pi pi-star',
    ahorrado: 0,
    objetivo: 0,
    fechaMeta: ''
  };

  metas: Meta[] = [
    {
      id: 1,
      nombre: 'Viaje a Europa',
      descripcion: 'Vacaciones de fin de año',
      icono: 'pi pi-send',
      ahorrado: 1860,
      objetivo: 3000,
      fechaMeta: 'Dic 2026'
    },
    {
      id: 2,
      nombre: 'Fondo de emergencia',
      descripcion: 'Reserva para imprevistos',
      icono: 'pi pi-shield',
      ahorrado: 4000,
      objetivo: 5000,
      fechaMeta: 'Continuo'
    },
    {
      id: 3,
      nombre: 'Laptop nueva',
      descripcion: 'Para trabajo y estudio',
      icono: 'pi pi-desktop',
      ahorrado: 320,
      objetivo: 1200,
      fechaMeta: 'Mar 2027'
    }
  ];

  getPorcentaje(meta: Meta): number {
    return Math.round((meta.ahorrado / meta.objetivo) * 100);
  }

  getEstado(meta: Meta): string {
    const p = this.getPorcentaje(meta);
    if (p >= 100) return 'completada';
    if (p >= 60)  return 'avanzada';
    if (p >= 30)  return 'media';
    return 'inicio';
  }

  abrirDialog(): void {
    this.nuevaMeta = { nombre: '', descripcion: '', icono: 'pi pi-star', ahorrado: 0, objetivo: 0, fechaMeta: '' };
    this.mostrarDialog = true;
  }

  guardarMeta(): void {
    if (!this.nuevaMeta.nombre || !this.nuevaMeta.objetivo) return;
    this.metas.push({
      id: this.metas.length + 1,
      nombre: this.nuevaMeta.nombre!,
      descripcion: this.nuevaMeta.descripcion || '',
      icono: 'pi pi-star',
      ahorrado: this.nuevaMeta.ahorrado || 0,
      objetivo: this.nuevaMeta.objetivo!,
      fechaMeta: this.nuevaMeta.fechaMeta || 'Sin fecha'
    });
    this.mostrarDialog = false;
  }

  eliminarMeta(id: number): void {
    this.metas = this.metas.filter(m => m.id !== id);
  }

  get totalAhorrado(): number {
  return this.metas.reduce((a, m) => a + m.ahorrado, 0);
}

get totalObjetivo(): number {
  return this.metas.reduce((a, m) => a + m.objetivo, 0);
}
}

