import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovimientoStockService } from '../../services/movimiento-stock.service';
import { ProductoService } from '../../services/producto.service';
import { MovimientoStock, TipoMovimiento } from '../../models/movimiento-stock';
import { Producto } from '../../models/producto';
import { Page } from '../../models/page';

@Component({
  selector: 'app-movimientos-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movimientos-list.html',
  styleUrl: './movimientos-list.css'
})
export class MovimientosList implements OnInit {

  productos: Producto[] = [];
  movimientos: MovimientoStock[] = [];

  cargando = false;
  error?: string;

  filtroProductoId: number = 0;

  formMovimiento: MovimientoStock = {
    tipo: 'ENTRADA',
    cantidad: 1,
    productoId: 0,
    descripcion: ''
  };

  tipos: TipoMovimiento[] = ['ENTRADA', 'SALIDA'];

  constructor(
    private movimientoService: MovimientoStockService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarMovimientos();
  }

  cargarProductos(): void {

    this.productoService.listar('', 0, 100).subscribe({
      next: (pageData: Page<Producto>) => {
        this.productos = pageData.content;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar productos';
      }
    });
  }

  cargarMovimientos(): void {
    this.cargando = true;
    this.error = undefined;

    const obs = this.filtroProductoId
      ? this.movimientoService.listarPorProducto(this.filtroProductoId)
      : this.movimientoService.listarTodos();

    obs.subscribe({
      next: (data: MovimientoStock[]) => {
        this.movimientos = data;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar movimientos';
        this.cargando = false;
      }
    });
  }

  aplicarFiltro(): void {
    this.cargarMovimientos();
  }

  limpiarFormulario(): void {
    this.formMovimiento = {
      tipo: 'ENTRADA',
      cantidad: 1,
      productoId: 0,
      descripcion: ''
    };
  }

  registrarMovimiento(): void {
    if (!this.formMovimiento.productoId || this.formMovimiento.productoId === 0) {
      this.error = 'Debes seleccionar un producto';
      return;
    }
    if (!this.formMovimiento.cantidad || this.formMovimiento.cantidad <= 0) {
      this.error = 'La cantidad debe ser mayor que 0';
      return;
    }

    this.error = undefined;

    this.movimientoService.registrar(this.formMovimiento).subscribe({
      next: () => {
        this.limpiarFormulario();
        this.cargarMovimientos();
      },
      error: (err: any) => {
        console.error(err);
        
        this.error = 'Error al registrar movimiento (revisa el stock o los datos)';
      }
    });
  }

  nombreProducto(productoId: number): string {
    const p = this.productos.find(pr => pr.id === productoId);
    return p ? p.nombre : `#${productoId}`;
  }
}
