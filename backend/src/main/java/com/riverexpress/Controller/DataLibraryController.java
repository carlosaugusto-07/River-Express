package com.riverexpress.Controller;

import com.riverexpress.Entity.Equipment;
import com.riverexpress.Entity.Product;
import com.riverexpress.Repository.EquipmentRepository;
import com.riverexpress.Repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping
@RequiredArgsConstructor
public class DataLibraryController {

    private final EquipmentRepository equipmentRepository;
    private final ProductRepository productRepository;

    // ===================== EQUIPMENTS =====================

    @GetMapping("/equipments")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Equipment> getAllEquipments() {
        return equipmentRepository.findAll();
    }

    // ===================== PRODUCTS =====================

    @GetMapping("/products")
    @PreAuthorize("hasRole('ADMIN')")
    public List<com.riverexpress.Entity.Product> getAllProducts() {
        return productRepository.findAll();
    }

}
