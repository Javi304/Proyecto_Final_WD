package com.inventario.inventario_backend.service;

import com.inventario.inventario_backend.dto.ProductoDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductoService {

    Page<ProductoDTO> listar(String filtroNombre, Pageable pageable);

    ProductoDTO obtenerPorId(Long id);

    ProductoDTO crear(ProductoDTO dto);

    ProductoDTO actualizar(Long id, ProductoDTO dto);

    void eliminar(Long id);
}
