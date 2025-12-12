import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-categorias-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias-list.html',
  styleUrl: './categorias-list.css',
})
export class CategoriasList implements OnInit {

  categorias: Categoria[] = [];
  cargando = false;
  error?: string;

  // modelo del formulario
  formCategoria: Categoria = { nombre: '', descripcion: '' };
  editando = false; // false = creando, true = editando

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.cargando = true;
    this.error = undefined;

    this.categoriaService.listar().subscribe({
      next: (data) => {
        this.categorias = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Error al cargar categorías';
        this.cargando = false;
      }
    });
  }

  nuevaCategoria(): void {
    this.formCategoria = { nombre: '', descripcion: '' };
    this.editando = false;
  }

  editarCategoria(cat: Categoria): void {
 
    this.formCategoria = { ...cat };
    this.editando = true;
  }

  guardarCategoria(): void {
    if (!this.formCategoria.nombre || this.formCategoria.nombre.trim() === '') {
      this.error = 'El nombre es obligatorio';
      return;
    }

    this.error = undefined;

    if (this.editando && this.formCategoria.id) {
      
      this.categoriaService.actualizar(this.formCategoria.id, this.formCategoria)
        .subscribe({
          next: () => {
            this.nuevaCategoria();       
            this.cargarCategorias();     
          },
          error: (err) => {
            console.error(err);
            this.error = 'Error al actualizar la categoría';
          }
        });
    } else {
      
      const nueva: Categoria = {
        nombre: this.formCategoria.nombre,
        descripcion: this.formCategoria.descripcion
      };
      this.categoriaService.crear(nueva)
        .subscribe({
          next: () => {
            this.nuevaCategoria();
            this.cargarCategorias();
          },
          error: (err) => {
            console.error(err);
            this.error = 'Error al crear la categoría';
          }
        });
    }
  }

  eliminarCategoria(cat: Categoria): void {
    if (!cat.id) { return; }
    const ok = confirm(`¿Eliminar la categoría "${cat.nombre}"?`);
    if (!ok) { return; }

    this.categoriaService.eliminar(cat.id)
      .subscribe({
        next: () => this.cargarCategorias(),
        error: (err) => {
          console.error(err);
          this.error = 'Error al eliminar la categoría';
        }
      });
  }
}
