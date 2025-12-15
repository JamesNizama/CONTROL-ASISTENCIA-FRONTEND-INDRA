import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { DataServiceService } from '../../services/data-service.service';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { UserService } from 'src/app/core/services/user.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  mainMenu: {
    defaultOptions: Array<any>;
    accessLink: Array<any>;
  } = {
    defaultOptions: [],
    accessLink: [],
  };

  customOptions: Array<any> = [];

  currendata$!: Observable<string>;
  currenMessage$!: Observable<string>;

  userId: number | null = null;
  userName: string = 'Usuario';
  userRole: string = 'Usuario';
  userEmail: string = '';
  isAdmin: boolean = false;

  constructor(
    private dataService: DataServiceService,
    private authService: AuthService,
    private userService: UserService
  ) {
    this.currendata$ = this.dataService.currentData;
    this.currenMessage$ = this.dataService.currentMessage;
  }

  ngOnInit(): void {
    this.loadUserInfo();
    this.loadMenuByRole();
  }

  loadMenuByRole(): void {
    const userOptions = [
      {
        name: 'Asistencia',
        icon: 'uil-sign-in-alt',
        router: ['/', 'asistencia'],
      },
      {
        name: 'Solicitar Justificación',
        icon: 'uil-file-edit-alt',
        router: ['/', 'justificacionSolicitud'],
      },
    ];

    const adminOptions = [
      {
        name: 'Inicio',
        icon: 'uil-estate',
        router: ['/', 'home'],
      },
      {
        name: 'Asistencia',
        icon: 'uil-sign-in-alt',
        router: ['/', 'asistencia'],
      },
      {
        name: 'Historial',
        icon: 'uil-history',
        router: ['/', 'history'],
      },
      {
        name: 'Dashboard Administrativo',
        icon: 'uil-chart-line',
        router: ['/', 'dashboard'],
      },
      {
        name: 'Solicitar Justificación',
        icon: 'uil-file-edit-alt',
        router: ['/', 'justificacionSolicitud'],
      },
      {
        name: 'Aprobar Justificaciones',
        icon: 'uil-file-check-alt',
        router: ['/', 'justificacionAprobacion'],
      },
      {
        name: 'Crear Usuario',
        icon: 'uil-user-plus',
        router: ['/', 'usuario'],
      },
      {
        name: 'Configurar Horarios',
        icon: 'uil-clock',
        router: ['/', 'horario'],
      },
    ];

    // Asignar menú según el rol
    this.mainMenu.defaultOptions = this.isAdmin ? adminOptions : userOptions;

    this.mainMenu.accessLink = [
      {
        name: 'Configuración',
        icon: 'uil-setting',
        router: ['/', 'settings'],
      },
    ];
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/auth/login';
  }

  loadUserInfo(): void {
    const user = this.authService.getCurrentUser();

    if (!user) {
      return;
    }

    this.setUserFromToken(user);
    this.setUserRole(user);
    this.fetchUserInfoFromBackend();
  }

  // Extrae datos token
  private setUserFromToken(user: any): void {
    this.userName = user.sub || user.username || user.nombre || 'Usuario';
    this.userEmail = user.email || user.sub || '';
  }

  // Asigna rol usuario
  private setUserRole(user: any): void {
    const role = user.role || user.roles;

    if (!role) {
      return;
    }

    this.isAdmin = this.checkIfAdmin(role);
    this.userRole = this.isAdmin ? 'Administrador' : 'Usuario';
  }

  // Valida rol admin
  private checkIfAdmin(role: string | string[]): boolean {
    const adminRoles = ['ADMIN', 'ROLE_ADMIN'];

    if (typeof role === 'string') {
      return adminRoles.some((adminRole) =>
        role.toUpperCase().includes(adminRole)
      );
    }

    if (Array.isArray(role)) {
      return role.some((r) =>
        adminRoles.some((adminRole) => r.toUpperCase().includes(adminRole))
      );
    }

    return false;
  }

  // Consulta API usuario
  private fetchUserInfoFromBackend(): void {
    this.userService.getCurrentUserInfo().subscribe({
      next: (userInfo) => this.updateUserInfo(userInfo),
      error: (error) =>
        console.error('Error al obtener información del usuario:', error),
    });
  }

  // Actualiza datos usuario
  private updateUserInfo(userInfo: any): void {
    if (userInfo.id) {
      this.userId = userInfo.id;
    }

    this.userName = this.getFullName(userInfo) || this.userName;
  }

  // Construye nombre completo
  private getFullName(userInfo: any): string | null {
    if (userInfo.nombres && userInfo.apellidoPaterno) {
      return `${userInfo.nombres} ${userInfo.apellidoPaterno}`;
    }

    return userInfo.username || null;
  }
}
