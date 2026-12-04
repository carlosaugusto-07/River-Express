package com.riverexpress.Security.Services;

import com.riverexpress.Entity.Product;
import com.riverexpress.Repository.ProductRepository;
import com.riverexpress.Payload.Request.ProductRequest;
import com.riverexpress.Payload.Response.ProductResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    // Método de mapeamento Entity -> Response
    public ProductResponse mapToResponse(Product product) {
        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .status(product.getStatus())
                .material(product.getMaterial())
                .capacity(product.getCapacity())
                .width(product.getWidth())
                .height(product.getHeight())
                .shelfLife(product.getShelfLife())
                .brand(product.getBrand())
                .model(product.getModel())
                .description(product.getDescription())
                .build();
    }

    // =======================
    // READ (GET)
    // =======================

    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado com ID: " + id));
        return mapToResponse(product);
    }

    // =======================
    // CREATE (POST)
    // =======================
    public ProductResponse createProduct(ProductRequest request) {
        // Mapeamento Request -> Entity para salvar
        Product newProduct = Product.builder()
                .name(request.getName())
                .status(request.getStatus())
                .material(request.getMaterial())
                .capacity(request.getCapacity())
                .width(request.getWidth())
                .height(request.getHeight())
                .shelfLife(request.getShelfLife())
                .brand(request.getBrand())
                .model(request.getModel())
                .description(request.getDescription())
                .build();

        Product savedProduct = productRepository.save(newProduct);
        return mapToResponse(savedProduct);
    }

    // =======================
    // UPDATE (PUT/PATCH)
    // =======================
    public ProductResponse updateProduct(Long id, ProductRequest request) {

        Product productToUpdate = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado com ID: " + id));

        // Atualiza todos os campos da entidade com os dados do Request
        productToUpdate.setName(request.getName());
        productToUpdate.setStatus(request.getStatus());
        productToUpdate.setMaterial(request.getMaterial());
        productToUpdate.setCapacity(request.getCapacity());
        productToUpdate.setWidth(request.getWidth());
        productToUpdate.setHeight(request.getHeight());
        productToUpdate.setShelfLife(request.getShelfLife());
        productToUpdate.setBrand(request.getBrand());
        productToUpdate.setModel(request.getModel());
        productToUpdate.setDescription(request.getDescription());

        Product updatedProduct = productRepository.save(productToUpdate);
        return mapToResponse(updatedProduct);
    }

    // =======================
    // DELETE (DELETE)
    // =======================
    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Produto não encontrado com ID: " + id);
        }
        productRepository.deleteById(id);
    }
}