package com.inventario.inventario_backend.service.impl;

import com.inventario.inventario_backend.dto.ProductoDTO;
import com.inventario.inventario_backend.entity.Categoria;
import com.inventario.inventario_backend.entity.Producto;
import com.inventario.inventario_backend.exception.RecursoNoEncontradoException;
import com.inventario.inventario_backend.repository.CategoriaRepository;
import com.inventario.inventario_backend.repository.ProductoRepository;
import com.inventario.inventario_backend.service.ProductoService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ProductoServiceImpl implements ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;

    public ProductoServiceImpl(ProductoRepository productoRepository,
                               CategoriaRepository categoriaRepository) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
    }

    private ProductoDTO mapToDTO(Producto p) {
        ProductoDTO dto = new ProductoDTO();
        dto.setId(p.getId());
        dto.setNombre(p.getNombre());
        dto.setDescripcion(p.getDescripcion());
        dto.setPrecio(p.getPrecio());
        dto.setStockActual(p.getStockActual());
        dto.setCategoriaId(p.getCategoria().getId());
        dto.setCategoriaNombre(p.getCategoria().getNombre());
        return dto;
    }

    private Producto mapToEntity(ProductoDTO dto) {
        Producto p = new Producto();
        p.setId(dto.getId());
        p.setNombre(dto.getNombre());
        p.setDescripcion(dto.getDescripcion());
        p.setPrecio(dto.getPrecio());
        p.setStockActual(dto.getStockActual());

        Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Categoría no encontrada"));
        p.setCategoria(categoria);

        return p;
    }

    @Override
    public Page<ProductoDTO> listar(String filtroNombre, Pageable pageable) {
        Page<Producto> page;
        if (filtroNombre == null || filtroNombre.isBlank()) {
            page = productoRepository.findAll(pageable);
        } else {
            page = productoRepository.findByNombreContainingIgnoreCase(filtroNombre, pageable);
        }
        return page.map(this::mapToDTO);
    }

    @Override
    public ProductoDTO obtenerPorId(Long id) {
        Producto p = productoRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Producto no encontrado"));
        return mapToDTO(p);
    }

    @Override
    public ProductoDTO crear(ProductoDTO dto) {
        Producto p = mapToEntity(dto);
        Producto guardado = productoRepository.save(p);
        return mapToDTO(guardado);
    }

    @Override
    public ProductoDTO actualizar(Long id, ProductoDTO dto) {
        Producto existente = productoRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Producto no encontrado"));

        existente.setNombre(dto.getNombre());
        existente.setDescripcion(dto.getDescripcion());
        existente.setPrecio(dto.getPrecio());
        existente.setStockActual(dto.getStockActual());

        Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Categoría no encontrada"));
        existente.setCategoria(categoria);

        Producto actualizado = productoRepository.save(existente);
        return mapToDTO(actualizado);
    }

    @Override
    public void eliminar(Long id) {
        if (!productoRepository.existsById(id)) {
            throw new RecursoNoEncontradoException("Producto no encontrado");
        }
        productoRepository.deleteById(id);
    }
}
