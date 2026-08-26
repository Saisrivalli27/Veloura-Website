package com.veloura.controller;

import com.veloura.entity.WishlistItem;
import com.veloura.repository.WishlistItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistItemRepository wishlistItemRepository;

    @Autowired
    private com.veloura.repository.UserRepository userRepository;

    private String getAuthenticatedUserId() {
        org.springframework.security.core.Authentication authentication = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getPrincipal())) {
            throw new RuntimeException("User not authenticated");
        }
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .map(u -> u.getId().toString())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<WishlistItem>> getWishlistItems() {
        String userId = getAuthenticatedUserId();
        List<WishlistItem> items = wishlistItemRepository.findByUserId(userId);
        return ResponseEntity.ok(items);
    }

    @PostMapping("/add")
    @Transactional
    public ResponseEntity<?> addToWishlist(@RequestBody Map<String, Object> payload) {
        String userId = getAuthenticatedUserId();
        String productIdStr = (String) payload.get("productId");

        if (productIdStr == null) {
            return ResponseEntity.badRequest().body("productId is required.");
        }

        UUID productId = UUID.fromString(productIdStr);
        Optional<WishlistItem> existingItem = wishlistItemRepository.findByUserIdAndProductId(userId, productId);
        if (existingItem.isPresent()) {
            // Already in wishlist
            return ResponseEntity.ok(existingItem.get());
        }

        WishlistItem newItem = new WishlistItem();
        newItem.setUserId(userId);
        newItem.setProductId(productId);
        wishlistItemRepository.save(newItem);

        return ResponseEntity.ok(newItem);
    }

    @DeleteMapping("/remove")
    @Transactional
    public ResponseEntity<?> removeWishlistItem(@RequestParam String productId) {
        String userId = getAuthenticatedUserId();
        wishlistItemRepository.deleteByUserIdAndProductId(userId, UUID.fromString(productId));
        return ResponseEntity.ok("Item removed from wishlist");
    }
}
