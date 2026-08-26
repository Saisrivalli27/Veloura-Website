package com.veloura.controller.admin;

import com.veloura.repository.CollectionRepository;
import com.veloura.repository.OrderRepository;
import com.veloura.repository.ProductRepository;
import com.veloura.repository.UserRepository;
import com.veloura.entity.Order;
import com.veloura.entity.Product;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/dashboard")
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CollectionRepository collectionRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getDashboardStats() {
        long totalProducts = productRepository.count();
        long totalCollections = collectionRepository.count();
        long totalOrders = orderRepository.count();
        long totalCustomers = userRepository.count(); // Actually includes admins, but fine for now

        List<Order> allOrders = orderRepository.findAll();
        double totalRevenue = allOrders.stream()
                .filter(o -> "DELIVERED".equals(o.getStatus()) || "PAID".equals(o.getStatus()) || "SHIPPED".equals(o.getStatus()))
                .mapToDouble(Order::getTotalAmount)
                .sum();

        List<Order> recentOrders = allOrders.stream()
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .limit(5)
                .collect(Collectors.toList());

        List<Product> allProducts = productRepository.findAll();
        List<Product> lowStockProducts = allProducts.stream()
                .filter(p -> p.getStock() != null && p.getStock() < 10) // less than 10 is low stock
                .limit(5)
                .collect(Collectors.toList());

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalProducts", totalProducts);
        stats.put("totalCollections", totalCollections);
        stats.put("totalOrders", totalOrders);
        stats.put("totalCustomers", totalCustomers);
        stats.put("totalRevenue", totalRevenue);
        stats.put("recentOrders", recentOrders);
        stats.put("lowStockProducts", lowStockProducts);

        return ResponseEntity.ok(stats);
    }
}
