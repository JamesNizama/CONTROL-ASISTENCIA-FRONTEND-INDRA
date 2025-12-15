import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService , UserRequest} from '../../services/usuario.service';

@Component({
  selector: 'app-usuario-page',
  templateUrl: './usuario-page.component.html',
  styleUrls: ['./usuario-page.component.css']
})
export class UsuarioPageComponent implements OnInit {
  userForm: FormGroup;
  loading = false;
  message = '';
  messageType: 'success' | 'error' = 'success';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private userService: UsuarioService,
    private router: Router
  ) {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]],
      nombres: ['', [Validators.required, Validators.minLength(2)]],
      apellidoPaterno: ['', [Validators.required, Validators.minLength(2)]],
      apellidoMaterno: ['', [Validators.required, Validators.minLength(2)]],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      enabled: [true]
    });
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.markFormGroupTouched(this.userForm);
      this.showMessage('Por favor complete todos los campos correctamente', 'error');
      return;
    }

    this.loading = true;
    this.message = '';

    const userRequest: UserRequest = this.userForm.value;

    this.userService.createUser(userRequest).subscribe({
      next: (response) => {
        this.loading = false;
        this.showMessage('¡Usuario registrado exitosamente!', 'success');
        this.userForm.reset({ enabled: true });
      },
      error: (error) => {
        this.loading = false;
        const errorMsg = error.error?.message || 'Error al registrar usuario';
        this.showMessage(errorMsg, 'error');
        console.error('Error al crear usuario:', error);
      }
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  private showMessage(msg: string, type: 'success' | 'error'): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 5000);
  }


  get username() { return this.userForm.get('username'); }
  get password() { return this.userForm.get('password'); }
  get nombres() { return this.userForm.get('nombres'); }
  get apellidoPaterno() { return this.userForm.get('apellidoPaterno'); }
  get apellidoMaterno() { return this.userForm.get('apellidoMaterno'); }
  get dni() { return this.userForm.get('dni'); }
  get telefono() { return this.userForm.get('telefono'); }
}
