package com.inventario.inventario_backend.service.impl;

import com.inventario.inventario_backend.dto.CategoriaDTO;
import com.inventario.inventario_backend.entity.Categoria;
import com.inventario.inventario_backend.exception.RecursoNoEncontradoException;
import com.inventario.inventario_backend.repository.CategoriaRepository;
import com.inventario.inventario_backend.service.CategoriaService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoriaServiceImpl implements CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public CategoriaServiceImpl(CategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    private CategoriaDTO mapToDTO(Categoria entidad) {
        CategoriaDTO dto = new CategoriaDTO();
        dto.setId(entidad.getId());
        dto.setNombre(entidad.getNombre());
        dto.setDescripcion(entidad.getDescripcion());
        return dto;
    }

    private Categoria mapToEntity(CategoriaDTO dto) {
        Categoria c = new Categoria();
        c.setId(dto.getId());
        c.setNombre(dto.getNombre());
        c.setDescripcion(dto.getDescripcion());
        return c;
    }

    @Override
    public List<CategoriaDTO> listar() {
        return categoriaRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CategoriaDTO obtenerPorId(Long id) {
        Categoria c = categoriaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Categoría no encontrada"));
        return mapToDTO(c);
    }

    @Override
    public CategoriaDTO crear(CategoriaDTO dto) {
        Categoria c = new Categoria();
        c.setNombre(dto.getNombre());
        c.setDescripcion(dto.getDescripcion());

        Categoria guardada = categoriaRepository.save(c);
        return mapToDTO(guardada);
    }   


    @Override
    public CategoriaDTO actualizar(Long id, CategoriaDTO dto) {
        Categoria c = categoriaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Categoría no encontrada"));

        c.setNombre(dto.getNombre());
        c.setDescripcion(dto.getDescripcion());

        Categoria actualizada = categoriaRepository.save(c);
        return mapToDTO(actualizada);
    }

    @Override
    public void eliminar(Long id) {
        if (!categoriaRepository.existsById(id)) {
            throw new RecursoNoEncontradoException("Categoría no encontrada");
        }
        categoriaRepository.deleteById(id);
    }
}

