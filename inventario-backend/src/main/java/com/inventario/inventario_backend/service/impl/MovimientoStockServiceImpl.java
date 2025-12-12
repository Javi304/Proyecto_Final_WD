package com.inventario.inventario_backend.service.impl;

import com.inventario.inventario_backend.dto.MovimientoStockDTO;
import com.inventario.inventario_backend.entity.MovimientoStock;
import com.inventario.inventario_backend.entity.Producto;
import com.inventario.inventario_backend.exception.RecursoNoEncontradoException;
import com.inventario.inventario_backend.exception.StockInsuficienteException;
import com.inventario.inventario_backend.repository.MovimientoStockRepository;
import com.inventario.inventario_backend.repository.ProductoRepository;
import com.inventario.inventario_backend.service.MovimientoStockService;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MovimientoStockServiceImpl implements MovimientoStockService {

    private final MovimientoStockRepository movimientoStockRepository;
    private final ProductoRepository productoRepository;

    private final DateTimeFormatter formatter = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    public MovimientoStockServiceImpl(MovimientoStockRepository movimientoStockRepository,
                                      ProductoRepository productoRepository) {
        this.movimientoStockRepository = movimientoStockRepository;
        this.productoRepository = productoRepository;
    }

    private MovimientoStockDTO mapToDTO(MovimientoStock m) {
        MovimientoStockDTO dto = new MovimientoStockDTO();
        dto.setId(m.getId());
        dto.setTipo(MovimientoStockDTO.TipoMovimiento.valueOf(m.getTipo().name()));
        dto.setCantidad(m.getCantidad());
        dto.setProductoId(m.getProducto().getId());
        dto.setDescripcion(m.getDescripcion());
        dto.setFecha(m.getFecha().format(formatter));
        return dto;
    }

    @Override
    public MovimientoStockDTO registrarMovimiento(MovimientoStockDTO dto) {
        Producto producto = productoRepository.findById(dto.getProductoId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Producto no encontrado"));

        
        if (dto.getTipo() == MovimientoStockDTO.TipoMovimiento.SALIDA &&
                producto.getStockActual() < dto.getCantidad()) {
            throw new StockInsuficienteException("No hay stock suficiente para la salida");
        }

        // Crear movimiento
        MovimientoStock movimiento = new MovimientoStock();
        movimiento.setTipo(MovimientoStock.TipoMovimiento.valueOf(dto.getTipo().name()));
        movimiento.setCantidad(dto.getCantidad());
        movimiento.setProducto(producto);
        movimiento.setDescripcion(dto.getDescripcion());
        
        
        if (dto.getTipo() == MovimientoStockDTO.TipoMovimiento.ENTRADA) {
            producto.setStockActual(producto.getStockActual() + dto.getCantidad());
        } else { // SALIDA
            producto.setStockActual(producto.getStockActual() - dto.getCantidad());
        }

        productoRepository.save(producto);
        MovimientoStock guardado = movimientoStockRepository.save(movimiento);

        return mapToDTO(guardado);
    }

    @Override
    public List<MovimientoStockDTO> listarTodos() {
        return movimientoStockRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<MovimientoStockDTO> listarPorProducto(Long productoId) {
        return movimientoStockRepository.findByProductoId(productoId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
}

