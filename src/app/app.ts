import { Component, signal } from '@angular/core';

interface Venta {
  cliente: string;
  producto: string;
  monto: number;
  estado: 'Pagado' | 'Pendiente' | 'Rechazado';
}

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly seccion = signal('Inicio');
  protected readonly mostrarAviso = signal(true);
  protected readonly menu = ['Inicio', 'Ventas', 'Clientes', 'Reportes', 'Ajustes'];

  protected readonly kpis = [
    { titulo: 'Ingresos', valor: '$48,200', cambio: '+12%', positivo: true },
    { titulo: 'Pedidos', valor: '1,284', cambio: '-3%', positivo: false },
    { titulo: 'Clientes nuevos', valor: '312', cambio: '+8%', positivo: true },
    { titulo: 'Reembolsos', valor: '24', cambio: '+1%', positivo: false },
  ];

  protected readonly ventas: Venta[] = [
    { cliente: 'Ana Torres', producto: 'Plan Pro', monto: 120, estado: 'Pagado' },
    { cliente: 'Luis Gómez', producto: 'Plan Básico', monto: 40, estado: 'Pendiente' },
    { cliente: 'María Ruiz', producto: 'Plan Empresa', monto: 560, estado: 'Rechazado' },
    { cliente: 'Carlos Peña', producto: 'Plan Pro', monto: 120, estado: 'Pagado' },
  ];

  protected cambiarSeccion(nombre: string) {
    this.seccion.set(nombre);
  }

  protected cerrarAviso() {
    this.mostrarAviso.set(false);
  }
}
