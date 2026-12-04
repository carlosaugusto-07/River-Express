package com.riverexpress.Entity;
import com.riverexpress.Entity.ERole;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ERole.ProductStatus status;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ERole.ProductMaterial material;

    // Campos que podem ser nulos
    private Double capacity;
    private Double width;
    private Double height;
    private String shelfLife; // Armazenado como String (Data ISO) ou pode ser LocalDate/Date

    @Column(nullable = false)
    private String brand;
    private String model;
    private String description;
}


