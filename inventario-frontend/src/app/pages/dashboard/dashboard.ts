import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../services/categoria.service';
import { ProductoService } from '../../services/producto.service';
import { Categoria } from '../../models/categoria';
import { Producto } from '../../models/producto';
import { Page } from '../../models/page';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  
  totalCategorias = 0;
  totalProductos = 0;
  productosBajoStock: Producto[] = [];

  cargando = false;
  error?: string;

  private readonly UMBRAL_STOCK = 5;

  constructor(
    private categoriaService: CategoriaService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando = true;
    this.error = undefined;

    this.categoriaService.listar().subscribe({
      next: (cats: Categoria[]) => {
        this.totalCategorias = cats.length;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar categorías';
        this.cargando = false;
      }
    });

    this.productoService.listar('', 0, 200).subscribe({
      next: (pageData: Page<Producto>) => {
        const productos = pageData.content;
        this.totalProductos = pageData.totalElements;

        this.productosBajoStock = productos.filter(
          p => p.stockActual < this.UMBRAL_STOCK
        );

        this.cargando = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar productos';
        this.cargando = false;
      }
    });
  }
}
