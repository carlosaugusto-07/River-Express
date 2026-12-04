package com.riverexpress.Entity;

import com.riverexpress.Entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Usuário que fez o pedido
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Produto solicitado
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    @Column(length = 500)
    private String observations;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    private LocalDateTime createdAt;
}
