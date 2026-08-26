package com.veloura.controller;

import com.veloura.entity.Address;
import com.veloura.repository.AddressRepository;
import com.veloura.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/addresses")
public class AddressController {

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private UserRepository userRepository;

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

    @GetMapping
    public ResponseEntity<List<Address>> getAddresses() {
        String userId = getAuthenticatedUserId();
        List<Address> addresses = addressRepository.findByUserId(UUID.fromString(userId));
        return ResponseEntity.ok(addresses);
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> addAddress(@Valid @RequestBody Address address) {
        String userId = getAuthenticatedUserId();
        address.setUserId(UUID.fromString(userId));
        
        address.setStreet(address.getAddressLine1());
        address.setLocality(address.getAddressLine2());
        
        if (address.getType() == null || address.getType().trim().isEmpty()) {
            address.setType("Home");
        }
        
        // If it's the first address or marked as default, handle defaults
        List<Address> existing = addressRepository.findByUserId(UUID.fromString(userId));
        if (existing.isEmpty() || (address.getIsDefault() != null && address.getIsDefault())) {
            address.setIsDefault(true);
            existing.forEach(a -> {
                a.setIsDefault(false);
                addressRepository.save(a);
            });
        }
        
        Address saved = addressRepository.save(address);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    @Transactional
    public ResponseEntity<?> updateAddress(@PathVariable UUID id, @Valid @RequestBody Address updatedAddress) {
        String userId = getAuthenticatedUserId();
        Optional<Address> existingOpt = addressRepository.findByIdAndUserId(id, UUID.fromString(userId));
        
        if (existingOpt.isPresent()) {
            Address address = existingOpt.get();
            address.setRecipientName(updatedAddress.getRecipientName());
            address.setPhone(updatedAddress.getPhone());
            address.setAddressLine1(updatedAddress.getAddressLine1());
            address.setAddressLine2(updatedAddress.getAddressLine2());
            address.setCity(updatedAddress.getCity());
            address.setState(updatedAddress.getState());
            address.setPostalCode(updatedAddress.getPostalCode());
            address.setCountry(updatedAddress.getCountry());
            
            address.setStreet(updatedAddress.getAddressLine1());
            address.setLocality(updatedAddress.getAddressLine2());
            
            if (updatedAddress.getType() != null && !updatedAddress.getType().trim().isEmpty()) {
                address.setType(updatedAddress.getType());
            }
            
            if (updatedAddress.getIsDefault() != null && updatedAddress.getIsDefault()) {
                address.setIsDefault(true);
                List<Address> existing = addressRepository.findByUserId(UUID.fromString(userId));
                existing.stream().filter(a -> !a.getId().equals(id)).forEach(a -> {
                    a.setIsDefault(false);
                    addressRepository.save(a);
                });
            } else if (updatedAddress.getIsDefault() != null && !updatedAddress.getIsDefault()) {
                address.setIsDefault(false);
            }
            
            return ResponseEntity.ok(addressRepository.save(address));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<?> deleteAddress(@PathVariable UUID id) {
        String userId = getAuthenticatedUserId();
        Optional<Address> existingOpt = addressRepository.findByIdAndUserId(id, UUID.fromString(userId));
        
        if (existingOpt.isPresent()) {
            Address address = existingOpt.get();
            addressRepository.delete(address);
            
            // Re-assign default if needed
            if (address.getIsDefault() != null && address.getIsDefault()) {
                List<Address> remaining = addressRepository.findByUserId(UUID.fromString(userId));
                if (!remaining.isEmpty()) {
                    Address newDefault = remaining.get(0);
                    newDefault.setIsDefault(true);
                    addressRepository.save(newDefault);
                }
            }
            
            return ResponseEntity.ok("Address deleted");
        }
        return ResponseEntity.notFound().build();
    }
}
