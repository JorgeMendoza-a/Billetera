import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { DividerModule } from 'primeng/divider';

interface ResumenMes {
  ingresos: number;
  gastos: number;
  balance: number;
}

@Component({
  selector: 'app-analisis',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    ProgressBarModule,
    DividerModule
  ],
  templateUrl: './analisis.component.html',
  styleUrls: ['./analisis.component.scss']
})
export class AnalisisComponent {

  meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
           'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];

  mesActual: number = 4;
  anioActual: number = 2026;

  presupuesto: number = 200.00;
  gastado: number = 5.00;

  get disponible(): number {
    return this.presupuesto - this.gastado;
  }

  get porcentajeGastado(): number {
    return Math.round((this.gastado / this.presupuesto) * 100);
  }

  get nombreMes(): string {
    return this.meses[this.mesActual];
  }

  get estadoPresupuesto(): { titulo: string; mensaje: string; icono: string; tipo: string } {
    if (this.porcentajeGastado <= 30) {
      return { titulo: 'Todo bajo control', mensaje: `Solo usaste el ${this.porcentajeGastado}% de tu presupuesto. Tus gastos están saludables.`, icono: 'pi pi-check-circle', tipo: 'ok' };
    } else if (this.porcentajeGastado <= 70) {
      return { titulo: 'Vas por buen camino', mensaje: `Llevas el ${this.porcentajeGastado}% de tu presupuesto. Sigue controlando tus gastos.`, icono: 'pi pi-info-circle', tipo: 'medio' };
    } else {
      return { titulo: 'Cuidado con el presupuesto', mensaje: `Ya usaste el ${this.porcentajeGastado}% de tu presupuesto. Revisa tus gastos.`, icono: 'pi pi-exclamation-triangle', tipo: 'alerta' };
    }
  }

  resumen: ResumenMes = {
    ingresos: 2380.00,
    gastos: 5.00,
    balance: 2375.00
  };

  cambiarMes(dir: number): void {
    this.mesActual += dir;
    if (this.mesActual < 0)  { this.mesActual = 11; this.anioActual--; }
    if (this.mesActual > 11) { this.mesActual = 0;  this.anioActual++; }
  }
}