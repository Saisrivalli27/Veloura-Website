package com.veloura.repository;

import com.veloura.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;
import com.veloura.entity.Order;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, UUID> {
    void deleteByOrder(Order order);
}
