import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';

interface OpcionMenu {
  icono: string;
  titulo: string;
  descripcion: string;
  accion: string;
}

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    ButtonModule,
    DividerModule,
    TagModule,
    DialogModule,
    InputTextModule
  ],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss']
})
export class PerfilComponent {

  mostrarDialog: boolean = false;

  usuario = {
    nombre: 'Jorge Mendoza',
    email: 'Jorge@example.com',
    telefono: '+593 99 123 4567',
    documento: '0912345678',
    cuentaDesde: 'Enero 2025',
    verificado: true
  };

  usuarioEdit = { ...this.usuario };

  opciones: OpcionMenu[] = [
    { icono: 'pi pi-user-edit', titulo: 'Datos personales',    descripcion: 'Nombre, documento, teléfono',   accion: 'editar'        },
    { icono: 'pi pi-shield',    titulo: 'Seguridad',           descripcion: 'PIN, biometría, 2FA',           accion: 'seguridad'     },
    { icono: 'pi pi-bell',      titulo: 'Notificaciones',      descripcion: 'Alertas de movimientos',        accion: 'notificaciones'},
    { icono: 'pi pi-credit-card',titulo: 'Límites y tarifas', descripcion: 'Transferencias y retiros',      accion: 'limites'       },
    { icono: 'pi pi-question-circle', titulo: 'Soporte',       descripcion: 'Centro de ayuda y chat',        accion: 'soporte'       },
    { icono: 'pi pi-info-circle', titulo: 'Acerca de',         descripcion: 'Versión 1.0.0 · VaultGreen',   accion: 'acerca'        },
  ];

  get iniciales(): string {
    return this.usuario.nombre
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('');
  }

  manejarAccion(accion: string): void {
    if (accion === 'editar') {
      this.usuarioEdit = { ...this.usuario };
      this.mostrarDialog = true;
    }
  }

  guardarPerfil(): void {
    this.usuario = { ...this.usuarioEdit };
    this.mostrarDialog = false;
  }

  cerrarSesion(): void {
    alert('Sesión cerrada');
  }
}