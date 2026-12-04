package com.riverexpress.Security.Services;

import com.riverexpress.Entity.Order;
import com.riverexpress.Entity.OrderStatus;
import com.riverexpress.Entity.User;
import com.riverexpress.Repository.OrderRepository;
import com.riverexpress.Repository.ProductRepository;
import com.riverexpress.Repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            OrderRepository orderRepository,
            ProductRepository productRepository,
            UserRepository userRepository
    ) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // Usuário cria pedido
    public Order createOrder(Long userId, Long productId, String observations) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        com.riverexpress.Entity.Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));

        Order order = new Order();
        order.setUser(user);
        order.setProduct(product);
        order.setObservations(observations);
        order.setStatus(OrderStatus.PENDENTE);
        order.setCreatedAt(LocalDateTime.now());

        return orderRepository.save(order);
    }

    // Admin aprova pedido
    public Order approveOrder(Long orderId) {
        Order order = findOrder(orderId);
        order.setStatus(OrderStatus.APROVADO);
        return orderRepository.save(order);
    }

    // Admin rejeita pedido
    public Order rejectOrder(Long orderId) {
        Order order = findOrder(orderId);
        order.setStatus(OrderStatus.REJEITADO);
        return orderRepository.save(order);
    }

    public List<Order> listPendingOrders() {
        return orderRepository.findByStatus(OrderStatus.PENDENTE);
    }

    private Order findOrder(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado"));
    }
}
