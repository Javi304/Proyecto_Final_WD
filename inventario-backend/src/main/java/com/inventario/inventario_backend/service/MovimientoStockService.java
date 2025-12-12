package com.inventario.inventario_backend.service;

import com.inventario.inventario_backend.dto.MovimientoStockDTO;

import java.util.List;

public interface MovimientoStockService {

    MovimientoStockDTO registrarMovimiento(MovimientoStockDTO dto);

    List<MovimientoStockDTO> listarTodos();

    List<MovimientoStockDTO> listarPorProducto(Long productoId);
}
