package com.riverexpress.Payload.Request;

import com.riverexpress.Entity.ERole;
import lombok.Builder;
import lombok.Data;

// @Data, @Builder ou o uso de Records (Java 16+) são ideais para Payloads
@Data
@Builder
public class ProductRequest {
    // IDs não são incluídos no Request para criação.

    private String name;
    private ERole.ProductStatus status;
    private ERole.ProductMaterial material;

    private Double capacity;
    private Double width;
    private Double height;
    private String shelfLife;

    private String brand;
    private String model;
    private String description;
}