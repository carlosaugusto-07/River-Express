package com.riverexpress.Controller;

import com.riverexpress.Entity.Order;
import com.riverexpress.Security.Services.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(
            @RequestParam Long userId,
            @RequestParam Long productId,
            @RequestParam String observations
    ) {
        return ResponseEntity.ok(
                orderService.createOrder(userId, productId, observations)
        );
    }
}
