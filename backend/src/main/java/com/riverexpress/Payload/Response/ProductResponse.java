package com.riverexpress.Payload.Response;

import com.riverexpress.Entity.ERole;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProductResponse {
    private Long id;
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