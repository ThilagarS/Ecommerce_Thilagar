package com.shopnest.backend.controller;

import com.shopnest.backend.model.Order;
import com.shopnest.backend.model.OrderItem;
import com.shopnest.backend.model.CartItem;
import com.shopnest.backend.model.User;
import com.shopnest.backend.repository.OrderRepository;
import com.shopnest.backend.repository.CartItemRepository;
import com.shopnest.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof UserDetails) {
            String email = ((UserDetails) principal).getUsername();
            return userRepository.findByEmail(email).orElse(null);
        }
        return null;
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> placeOrder(@RequestBody Order orderRequest) {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.status(401).build();

        List<CartItem> cartItems = cartItemRepository.findByUser(user);
        if (cartItems.isEmpty()) return ResponseEntity.badRequest().body("Cart is empty");

        Order order = new Order();
        order.setUser(user);
        order.setShippingAddress(orderRequest.getShippingAddress());
        order.setPaymentMethod(orderRequest.getPaymentMethod());
        order.setStatus("PENDING");

        double total = 0;
        List<OrderItem> items = cartItems.stream().map(cartItem -> {
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(cartItem.getProduct());
            item.setQuantity(cartItem.getQuantity());
            item.setPrice(cartItem.getProduct().getPrice());
            return item;
        }).collect(Collectors.toList());

        for(OrderItem item : items) {
            total += item.getPrice() * item.getQuantity();
        }

        order.setTotalAmount(total);
        order.setItems(items);

        orderRepository.save(order);
        cartItemRepository.deleteByUser(user);

        return ResponseEntity.ok(order);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getUserOrders() {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(orderRepository.findByUserOrderByOrderDateDesc(user));
    }
}
