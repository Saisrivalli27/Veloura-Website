package com.veloura.repository;

import com.veloura.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, UUID> {
    List<CartItem> findByUserId(String userId);
    List<CartItem> findByUserIdAndProductId(String userId, String productId);
    Optional<CartItem> findByIdAndUserId(UUID id, String userId);
    void deleteByIdAndUserId(UUID id, String userId);
}
