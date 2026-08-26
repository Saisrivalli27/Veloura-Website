package com.veloura.repository;

import com.veloura.entity.OtpEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;
import java.time.LocalDateTime;

@Repository
public interface OtpRepository extends JpaRepository<OtpEntity, UUID> {
    
    Optional<OtpEntity> findTopByEmailOrderByCreatedAtDesc(String email);

    @Query("SELECT COUNT(o) FROM OtpEntity o WHERE o.email = :email AND o.createdAt > :since")
    long countRecentOtpsByEmail(String email, LocalDateTime since);

    @Query("SELECT COUNT(o) FROM OtpEntity o WHERE o.ipAddress = :ipAddress AND o.createdAt > :since")
    long countRecentOtpsByIp(String ipAddress, LocalDateTime since);
}
