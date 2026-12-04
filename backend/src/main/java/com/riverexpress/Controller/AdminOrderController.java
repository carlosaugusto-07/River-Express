package com.riverexpress.Controller;

import com.riverexpress.Entity.Order;
import com.riverexpress.Security.Services.OrderService;
import org.springframework.web.bind.annotation.*;


import java.util.List;

@RestController
@RequestMapping("/admin/orders")
public class AdminOrderController {

    private final OrderService orderService;

    public AdminOrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/pending")
    public List<Order> listPending() {
        return orderService.listPendingOrders();
    }

    @PutMapping("/{id}/approve")
    public Order approve(@PathVariable Long id) {
        return orderService.approveOrder(id);
    }

    @PutMapping("/{id}/reject")
    public Order reject(@PathVariable Long id) {
        return orderService.rejectOrder(id);
    }
}
