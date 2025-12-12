export type TipoMovimiento = 'ENTRADA' | 'SALIDA';

export interface MovimientoStock {
  id?: number;
  tipo: TipoMovimiento;
  cantidad: number;
  productoId: number;
  descripcion?: string;
  fecha?: string; // viene como string del backend
}
