import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { RouterLink } from '@angular/router';

interface Movimiento {
  descripcion: string;
  fecha: string;
  monto: number;
  tipo: 'ingreso' | 'gasto';
  icono: string;
}
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, TagModule, RouterLink], // 👈 agrega RouterLink aquí
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss']
})
export class InicioComponent {

  saldo: number = 12480.50;
  ingresos: number = 4200.00;
  gastos: number = 2140.00;
  ahorros: number = 2060.00;

  movimientos: Movimiento[] = [
    { descripcion: 'Depósito nómina',       fecha: 'Hoy, 09:00',    monto: 2400.00, tipo: 'ingreso', icono: 'pi pi-building' },
    { descripcion: 'Transferencia recibida', fecha: 'Hoy, 10:24',   monto: 850.00,  tipo: 'ingreso', icono: 'pi pi-arrow-down' },
    { descripcion: 'Pago Netflix',           fecha: 'Ayer, 18:02',  monto: 15.99,   tipo: 'gasto',   icono: 'pi pi-play' },
    { descripcion: 'Supermercado',           fecha: '2 jun, 14:30', monto: 68.40,   tipo: 'gasto',   icono: 'pi pi-shopping-cart' },
    { descripcion: 'Pago servicios',         fecha: '1 jun, 11:00', monto: 120.00,  tipo: 'gasto',   icono: 'pi pi-bolt' },
  ];
}