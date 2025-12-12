package com.inventario.inventario_backend.repository;

import com.inventario.inventario_backend.entity.MovimientoStock;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MovimientoStockRepository extends JpaRepository<MovimientoStock, Long> {

    List<MovimientoStock> findByProductoId(Long productoId);
}

