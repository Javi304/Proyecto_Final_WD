package com.inventario.inventario_backend.service;

import com.inventario.inventario_backend.dto.CategoriaDTO;
import java.util.List;

public interface CategoriaService {

    List<CategoriaDTO> listar();

    CategoriaDTO obtenerPorId(Long id);

    CategoriaDTO crear(CategoriaDTO dto);

    CategoriaDTO actualizar(Long id, CategoriaDTO dto);

    void eliminar(Long id);
}
