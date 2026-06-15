import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { TagModule } from 'primeng/tag';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';

interface Movimiento {
  id: number;
  descripcion: string;
  fecha: string;
  monto: number;
  tipo: 'ingreso' | 'gasto';
  categoria: string;
  estado: 'completado' | 'pendiente' | 'rechazado';
}

@Component({
  selector: 'app-movimientos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DropdownModule,
    TagModule,
    InputTextModule
  ],
  templateUrl: './movimientos.component.html',
  styleUrls: ['./movimientos.component.scss']
})
export class MovimientosComponent {

  busqueda: string = '';
  tipoSeleccionado: any = null;
  categoriaSeleccionada: any = null;

  tipos = [
    { label: 'Todos', value: null },
    { label: 'Ingresos', value: 'ingreso' },
    { label: 'Gastos',   value: 'gasto' }
  ];

  categorias = [
    { label: 'Todas',       value: null },
    { label: 'Nómina',      value: 'Nómina' },
    { label: 'Servicios',   value: 'Servicios' },
    { label: 'Compras',     value: 'Compras' },
    { label: 'Transf.',     value: 'Transferencia' },
    { label: 'Entretenimiento', value: 'Entretenimiento' }
  ];

  movimientos: Movimiento[] = [
    { id: 1, descripcion: 'Depósito nómina',        fecha: '03/06/2026', monto: 2400.00, tipo: 'ingreso', categoria: 'Nómina',          estado: 'completado' },
    { id: 2, descripcion: 'Transferencia recibida',  fecha: '05/06/2026', monto: 850.00,  tipo: 'ingreso', categoria: 'Transferencia',   estado: 'completado' },
    { id: 3, descripcion: 'Pago Netflix',            fecha: '04/06/2026', monto: 15.99,   tipo: 'gasto',   categoria: 'Entretenimiento', estado: 'completado' },
    { id: 4, descripcion: 'Supermercado',            fecha: '02/06/2026', monto: 68.40,   tipo: 'gasto',   categoria: 'Compras',         estado: 'completado' },
    { id: 5, descripcion: 'Pago servicios',          fecha: '01/06/2026', monto: 120.00,  tipo: 'gasto',   categoria: 'Servicios',       estado: 'pendiente'  },
    { id: 6, descripcion: 'Ingreso extra',           fecha: '01/06/2026', monto: 130.00,  tipo: 'ingreso', categoria: 'Transferencia',   estado: 'completado' },
    { id: 7, descripcion: 'Compra online',           fecha: '31/05/2026', monto: 234.50,  tipo: 'gasto',   categoria: 'Compras',         estado: 'rechazado'  },
    { id: 8, descripcion: 'Pago luz',                fecha: '30/05/2026', monto: 45.00,   tipo: 'gasto',   categoria: 'Servicios',       estado: 'completado' },
  ];

  get movimientosFiltrados(): Movimiento[] {
    return this.movimientos.filter(m => {
      const coincideBusqueda = m.descripcion.toLowerCase()
        .includes(this.busqueda.toLowerCase());
      const coincideTipo = !this.tipoSeleccionado || m.tipo === this.tipoSeleccionado;
      const coincideCategoria = !this.categoriaSeleccionada || m.categoria === this.categoriaSeleccionada;
      return coincideBusqueda && coincideTipo && coincideCategoria;
    });
  }

 // ✅ Después
getSeverity(estado: string): 'success' | 'warning' | 'danger' | 'info' | 'secondary' | 'contrast' | undefined {
  switch(estado) {
    case 'completado': return 'success';
    case 'pendiente':  return 'warning';
    case 'rechazado':  return 'danger';
    default:           return 'info';
  }
}

  limpiarFiltros(): void {
    this.busqueda = '';
    this.tipoSeleccionado = null;
    this.categoriaSeleccionada = null;
  }
}