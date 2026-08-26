package com.veloura.controller;

import com.veloura.entity.Address;
import com.veloura.entity.CartItem;
import com.veloura.entity.Order;
import com.veloura.entity.Payment;
import com.veloura.repository.AddressRepository;
import com.veloura.repository.CartItemRepository;
import com.veloura.repository.OrderRepository;
import com.veloura.repository.OrderItemRepository;
import com.veloura.repository.PaymentRepository;
import com.veloura.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.ArrayList;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private UserRepository userRepository;

    private static final Pattern UPI_PATTERN = Pattern.compile("^[\\w.\\-_]{2,256}@[a-zA-Z]{2,64}$");

    private String getAuthenticatedUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.UNAUTHORIZED, "User not authenticated");
        }
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .map(u -> u.getId().toString())
                .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.UNAUTHORIZED, "User not found"));
    }

    @PostMapping("/checkout")
    @Transactional
    public ResponseEntity<?> checkout(@RequestBody Map<String, Object> payload) {
        String userId = getAuthenticatedUserId();
        String addressIdStr = (String) payload.get("addressId");
        String upiId = (String) payload.get("upiId");
        String paymentMethod = (String) payload.get("paymentMethod");
        Number totalAmountNum = (Number) payload.get("totalAmount"); // Ensure total amount is parsed properly

        if (addressIdStr == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Address ID is required."));
        }
        
        if (upiId == null || !UPI_PATTERN.matcher(upiId).matches()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid UPI ID format."));
        }

        UUID addressId;
        try {
            addressId = UUID.fromString(addressIdStr);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid Address ID format."));
        }

        Optional<Address> addressOpt = addressRepository.findByIdAndUserId(addressId, UUID.fromString(userId));
        if (addressOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Address not found or does not belong to the user."));
        }

        List<CartItem> cartItems = cartItemRepository.findByUserId(userId);
        if (cartItems.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Cart is empty."));
        }

        Double totalAmount = totalAmountNum != null ? totalAmountNum.doubleValue() : 0.0;
        if (totalAmount <= 0.0) {
            // Recalculate if not provided (assume some logic here, for now require it from frontend or we could fetch Product prices)
            return ResponseEntity.badRequest().body(Map.of("message", "Total amount must be greater than 0."));
        }

        // Create Order First
        Order order = new Order();
        order.setUserId(UUID.fromString(userId));
        order.setShippingAddress(addressOpt.get());
        order.setTotalAmount(totalAmount);
        
        if ("cod".equalsIgnoreCase(paymentMethod)) {
            order.setStatus("YET TO PAY");
        } else {
            order.setStatus("PAID");
        }
        
        order = orderRepository.saveAndFlush(order);

        // Prepare and Save Order Items
        for (CartItem cartItem : cartItems) {
            com.veloura.entity.OrderItem orderItem = new com.veloura.entity.OrderItem();
            orderItem.setOrder(order);
            orderItem.setProductId(cartItem.getProductId());
            orderItem.setName(cartItem.getName());
            orderItem.setPrice(cartItem.getPrice());
            orderItem.setImage(cartItem.getImage());
            orderItem.setVariant(cartItem.getVariant());
            orderItem.setQuantity(cartItem.getQuantity() != null ? cartItem.getQuantity() : 1);
            orderItemRepository.save(orderItem);
        }

        // Create Payment
        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setPaymentMethod("UPI");
        payment.setTransactionId(UUID.randomUUID().toString()); // Tokenized/mocked
        payment.setStatus("COMPLETED");
        paymentRepository.save(payment);

        // Clear Cart
        cartItemRepository.deleteAll(cartItems);

        return ResponseEntity.ok(Map.of(
                "message", "Order placed successfully!",
                "orderId", order.getId()
        ));
    }
    
    @GetMapping
    public ResponseEntity<?> getOrders() {
        String userIdStr = getAuthenticatedUserId();
        UUID userId = UUID.fromString(userIdStr);
        List<Order> orders = orderRepository.findByUserId(userId);
        return ResponseEntity.ok(orders);
    }
    
    @DeleteMapping
    @Transactional
    public ResponseEntity<?> clearOrders() {
        String userIdStr = getAuthenticatedUserId();
        UUID userId = UUID.fromString(userIdStr);
        List<Order> orders = orderRepository.findByUserId(userId);
        
        List<Order> toDelete = new ArrayList<>();
        for (Order order : orders) {
            if ("DELIVERED".equalsIgnoreCase(order.getStatus())) {
                toDelete.add(order);
            }
        }
        
        if (toDelete.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "No delivered orders to clear."));
        }
        
        for (Order order : toDelete) {
            paymentRepository.deleteByOrder(order);
        }
        orderRepository.deleteAll(toDelete);
        return ResponseEntity.ok(Map.of("message", "Delivered orders cleared successfully."));
    }
}
