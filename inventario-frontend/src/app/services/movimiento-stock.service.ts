import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovimientoStock } from '../models/movimiento-stock';

@Injectable({
  providedIn: 'root'
})
export class MovimientoStockService {

  private apiUrl = '/api/movimientos';

  constructor(private http: HttpClient) { }

  registrar(mov: MovimientoStock): Observable<MovimientoStock> {
    
    const body = {
      tipo: mov.tipo,
      cantidad: mov.cantidad,
      productoId: mov.productoId,
      descripcion: mov.descripcion
    };
    return this.http.post<MovimientoStock>(this.apiUrl, body);
  }

  listarTodos(): Observable<MovimientoStock[]> {
    return this.http.get<MovimientoStock[]>(this.apiUrl);
  }

  listarPorProducto(productoId: number): Observable<MovimientoStock[]> {
    return this.http.get<MovimientoStock[]>(`${this.apiUrl}/producto/${productoId}`);
  }
}
