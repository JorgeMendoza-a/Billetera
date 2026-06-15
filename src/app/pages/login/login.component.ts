import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    ButtonModule,
    PasswordModule,
    CheckboxModule,
    DividerModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  recordarme: boolean = false;
  cargando: boolean = false;
  error: string = '';

  constructor(private router: Router) {}

  iniciarSesion(): void {
    this.error = '';

    if (!this.email || !this.password) {
      this.error = 'Por favor completa todos los campos.';
      return;
    }

    this.cargando = true;

    // Simulamos autenticación con datos mock
    setTimeout(() => {
      if (this.email === 'jorge@example.com' && this.password === '1234') {
        this.router.navigate(['/inicio']);
      } else {
        this.error = 'Correo o contraseña incorrectos.';
        this.cargando = false;
      }
    }, 1200);
  }
}