import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';
import { Page } from '../models/page';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private apiUrl = '/api/productos';

  constructor(private http: HttpClient) { }

  listar(
    nombre: string = '',
    page: number = 0,
    size: number = 10,
    sortBy: string = 'nombre'
  ): Observable<Page<Producto>> {

    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy);

    if (nombre && nombre.trim() !== '') {
      params = params.set('nombre', nombre.trim());
    }

    return this.http.get<Page<Producto>>(this.apiUrl, { params });
  }

  obtener(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  crear(producto: Producto): Observable<Producto> {
    // no mandamos id ni categoriaNombre
    const body = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stockActual: producto.stockActual,
      categoriaId: producto.categoriaId
    };
    return this.http.post<Producto>(this.apiUrl, body);
  }

  actualizar(id: number, producto: Producto): Observable<Producto> {
    const body = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stockActual: producto.stockActual,
      categoriaId: producto.categoriaId
    };
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, body);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
