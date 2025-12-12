package com.inventario.inventario_backend.controller;

import com.inventario.inventario_backend.dto.MovimientoStockDTO;
import com.inventario.inventario_backend.service.MovimientoStockService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movimientos")
public class MovimientoStockController {

    private final MovimientoStockService movimientoStockService;

    public MovimientoStockController(MovimientoStockService movimientoStockService) {
        this.movimientoStockService = movimientoStockService;
    }

    @PostMapping
    public ResponseEntity<MovimientoStockDTO> registrar(@Valid @RequestBody MovimientoStockDTO dto) {
        MovimientoStockDTO creado = movimientoStockService.registrarMovimiento(dto);
        return new ResponseEntity<>(creado, HttpStatus.CREATED);
    }

    @GetMapping
    public List<MovimientoStockDTO> listarTodos() {
        return movimientoStockService.listarTodos();
    }

    @GetMapping("/producto/{productoId}")
    public List<MovimientoStockDTO> listarPorProducto(@PathVariable Long productoId) {
        return movimientoStockService.listarPorProducto(productoId);
    }
}

