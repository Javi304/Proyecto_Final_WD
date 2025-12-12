package com.inventario.inventario_backend.repository;

import com.inventario.inventario_backend.entity.Producto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

    Page<Producto> findByNombreContainingIgnoreCase(String nombre, Pageable pageable);

    List<Producto> findByStockActualLessThanEqual(Integer stock);
}
