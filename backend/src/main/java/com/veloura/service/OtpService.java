package com.veloura.service;

import com.veloura.entity.OtpEntity;
import com.veloura.repository.OtpRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class OtpService {

    private static final Logger logger = LoggerFactory.getLogger(OtpService.class);

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private static final int OTP_EXPIRATION_MINUTES = 10;
    private static final int MAX_ATTEMPTS = 5;
    private static final int RATE_LIMIT_MAX_REQUESTS = 1000; // Increased for testing
    
    private final SecureRandom secureRandom = new SecureRandom();

    public void generateAndSendOtp(String email, String ipAddress) {
        // Rate Limiting Check
        LocalDateTime oneHourAgo = LocalDateTime.now().minusHours(1);
        long emailCount = otpRepository.countRecentOtpsByEmail(email, oneHourAgo);
        if (emailCount >= RATE_LIMIT_MAX_REQUESTS) {
            logger.warn("Rate limit exceeded for email: {}", email);
            throw new RuntimeException("Too many requests. Please try again later.");
        }
        
        long ipCount = otpRepository.countRecentOtpsByIp(ipAddress, oneHourAgo);
        if (ipCount >= RATE_LIMIT_MAX_REQUESTS) {
            logger.warn("Rate limit exceeded for IP: {}", ipAddress);
            throw new RuntimeException("Too many requests. Please try again later.");
        }

        // Generate 6-digit OTP
        // Always generate a 6-digit number that does not start with 0
        int number = 100000 + secureRandom.nextInt(900000);
        String otpCode = String.valueOf(number);
        
        // Hash and Save
        OtpEntity otpEntity = new OtpEntity();
        otpEntity.setEmail(email);
        otpEntity.setOtpHash(passwordEncoder.encode(otpCode));
        otpEntity.setIpAddress(ipAddress);
        otpEntity.setExpiresAt(LocalDateTime.now().plusMinutes(OTP_EXPIRATION_MINUTES));
        
        otpRepository.save(otpEntity);
        
        // Send email
        emailService.sendOtpEmail(email, otpCode);
    }

    public boolean verifyOtp(String email, String otpCode) {
        Optional<OtpEntity> otpOptional = otpRepository.findTopByEmailOrderByCreatedAtDesc(email);
        
        if (otpOptional.isEmpty()) {
            throw new RuntimeException("No OTP requested for this email");
        }
        
        OtpEntity otpEntity = otpOptional.get();
        
        if (otpEntity.isUsed()) {
            throw new RuntimeException("This OTP has already been used");
        }
        
        if (otpEntity.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("This OTP has expired");
        }
        
        if (otpEntity.getAttempts() >= MAX_ATTEMPTS) {
            throw new RuntimeException("Too many failed attempts. Please request a new OTP.");
        }
        
        if (!passwordEncoder.matches(otpCode, otpEntity.getOtpHash())) {
            otpEntity.incrementAttempts();
            otpRepository.save(otpEntity);
            throw new RuntimeException("Invalid OTP code");
        }
        
        // Valid!
        otpEntity.setUsed(true);
        otpRepository.save(otpEntity);
        return true;
    }
}
