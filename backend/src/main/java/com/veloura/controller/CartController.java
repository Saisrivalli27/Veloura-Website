package com.veloura.controller;

import com.veloura.entity.CartItem;
import com.veloura.repository.CartItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private com.veloura.repository.UserRepository userRepository;

    private String getAuthenticatedUserId() {
        org.springframework.security.core.Authentication authentication = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.UNAUTHORIZED, "User not authenticated");
        }
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .map(u -> u.getId().toString())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<CartItem>> getCartItems() {
        String userId = getAuthenticatedUserId();
        List<CartItem> items = cartItemRepository.findByUserId(userId);
        return ResponseEntity.ok(items);
    }

    @PostMapping("/add")
    @Transactional
    public ResponseEntity<?> addToCart(@RequestBody Map<String, Object> payload) {
        String userId = getAuthenticatedUserId();
        String productIdStr = (String) payload.get("productId");
        Integer quantity = payload.containsKey("quantity") ? (Integer) payload.get("quantity") : 1;

        if (productIdStr == null) {
            return ResponseEntity.badRequest().body("productId is required.");
        }

        String productId = productIdStr;
        String variant = payload.containsKey("variant") ? (String) payload.get("variant") : null;
        
        List<CartItem> existingItems = cartItemRepository.findByUserIdAndProductId(userId, productId);
        Optional<CartItem> existingItem = existingItems.stream()
            .filter(item -> (variant == null && item.getVariant() == null) || (variant != null && variant.equals(item.getVariant())))
            .findFirst();
            
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
            cartItemRepository.save(item);
            return ResponseEntity.ok(item);
        }

        CartItem newItem = new CartItem();
        newItem.setUserId(userId);
        newItem.setProductId(productId);
        newItem.setQuantity(quantity);
        
        if (payload.containsKey("name")) newItem.setName((String) payload.get("name"));
        if (payload.containsKey("price")) {
            Object priceObj = payload.get("price");
            if (priceObj instanceof Number) newItem.setPrice(((Number) priceObj).doubleValue());
        }
        if (payload.containsKey("image")) newItem.setImage((String) payload.get("image"));
        if (payload.containsKey("variant")) newItem.setVariant((String) payload.get("variant"));
        if (payload.containsKey("selected")) newItem.setSelected((Boolean) payload.get("selected"));
        
        cartItemRepository.save(newItem);

        return ResponseEntity.ok(newItem);
    }

    @PutMapping("/update")
    @Transactional
    public ResponseEntity<?> updateQuantity(@RequestBody Map<String, Object> payload) {
        String userId = getAuthenticatedUserId();
        String cartItemIdStr = (String) payload.get("cartItemId");
        Integer quantity = (Integer) payload.get("quantity");

        if (cartItemIdStr == null || quantity == null) {
            return ResponseEntity.badRequest().body("cartItemId and quantity are required.");
        }

        UUID cartItemId;
        try {
            cartItemId = UUID.fromString(cartItemIdStr);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid cartItemId.");
        }

        Optional<CartItem> existingItem = cartItemRepository.findByIdAndUserId(cartItemId, userId);
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(quantity);
            if (quantity <= 0) {
                cartItemRepository.delete(item);
                return ResponseEntity.ok("Item removed");
            } else {
                cartItemRepository.save(item);
                return ResponseEntity.ok(item);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/remove")
    @Transactional
    public ResponseEntity<?> removeCartItem(@RequestParam String cartItemId) {
        String userId = getAuthenticatedUserId();
        try {
            UUID id = UUID.fromString(cartItemId);
            cartItemRepository.deleteByIdAndUserId(id, userId);
            return ResponseEntity.ok("Item removed from cart");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid cartItemId.");
        }
    }

    @PutMapping("/select")
    @Transactional
    public ResponseEntity<?> updateSelection(@RequestBody Map<String, Object> payload) {
        String userId = getAuthenticatedUserId();
        String cartItemIdStr = (String) payload.get("cartItemId");
        Boolean selected = (Boolean) payload.get("selected");

        if (cartItemIdStr == null || selected == null) {
            return ResponseEntity.badRequest().body("cartItemId and selected are required.");
        }

        UUID cartItemId;
        try {
            cartItemId = UUID.fromString(cartItemIdStr);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("Invalid cartItemId.");
        }

        Optional<CartItem> existingItem = cartItemRepository.findByIdAndUserId(cartItemId, userId);
        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setSelected(selected);
            cartItemRepository.save(item);
            return ResponseEntity.ok(item);
        }
        return ResponseEntity.notFound().build();
    }
}
