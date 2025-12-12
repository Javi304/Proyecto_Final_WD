import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
import { CategoriaService } from '../../services/categoria.service';
import { Producto } from '../../models/producto';
import { Categoria } from '../../models/categoria';
import { Page } from '../../models/page';

@Component({
  selector: 'app-productos-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos-list.html',
  styleUrl: './productos-list.css'
})
export class ProductosList implements OnInit {

  productos: Producto[] = [];
  categorias: Categoria[] = [];

  cargando = false;
  error?: string;

  // filtro
  filtroNombre = '';

  // paginación
  page = 0;
  size = 5;
  totalPages = 0;

  // formulario
  formProducto: Producto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    stockActual: 0,
    categoriaId: 0
  };
  editando = false;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarProductos();
  }

  cargarCategorias(): void {
    this.categoriaService.listar().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar categorías';
      }
    });
  }

  cargarProductos(): void {
    this.cargando = true;
    this.error = undefined;

    this.productoService.listar(this.filtroNombre, this.page, this.size).subscribe({
      next: (pageData: Page<Producto>) => {
        this.productos = pageData.content;
        this.totalPages = pageData.totalPages;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al cargar productos';
        this.cargando = false;
      }
    });
  }

  buscar(): void {
    this.page = 0;
    this.cargarProductos();
  }

  nuevaProducto(): void {
    this.formProducto = {
      nombre: '',
      descripcion: '',
      precio: 0,
      stockActual: 0,
      categoriaId: 0
    };
    this.editando = false;
  }

  editarProducto(p: Producto): void {
    this.formProducto = { ...p };
    this.editando = true;
  }

  guardarProducto(): void {
    if (!this.formProducto.nombre || this.formProducto.nombre.trim() === '') {
      this.error = 'El nombre es obligatorio';
      return;
    }
    if (!this.formProducto.categoriaId || this.formProducto.categoriaId === 0) {
      this.error = 'Debes seleccionar una categoría';
      return;
    }

    this.error = undefined;

    if (this.editando && this.formProducto.id) {
      this.productoService.actualizar(this.formProducto.id, this.formProducto).subscribe({
        next: () => {
          this.nuevaProducto();
          this.cargarProductos();
        },
        error: (err: any) => {
          console.error(err);
          this.error = 'Error al actualizar el producto';
        }
      });
    } else {
      this.productoService.crear(this.formProducto).subscribe({
        next: () => {
          this.nuevaProducto();
          this.cargarProductos();
        },
        error: (err: any) => {
          console.error(err);
          this.error = 'Error al crear el producto';
        }
      });
    }
  }

  eliminarProducto(p: Producto): void {
    if (!p.id) { return; }
    const ok = confirm(`¿Eliminar el producto "${p.nombre}"?`);
    if (!ok) { return; }

    this.productoService.eliminar(p.id).subscribe({
      next: () => this.cargarProductos(),
      error: (err: any) => {
        console.error(err);
        this.error = 'Error al eliminar el producto';
      }
    });
  }

  paginaAnterior(): void {
    if (this.page > 0) {
      this.page--;
      this.cargarProductos();
    }
  }

  paginaSiguiente(): void {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.cargarProductos();
    }
  }
}


