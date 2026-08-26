package com.veloura.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.veloura.entity.Address;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.HashMap;
import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class OrderControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @WithMockUser(username = "test@example.com")
    void testCheckoutWithInvalidUpiReturns400() throws Exception {
        Map<String, Object> payload = new HashMap<>();
        payload.put("addressId", "123e4567-e89b-12d3-a456-426614174000"); // some uuid
        payload.put("upiId", "invalid_upi_id"); // invalid
        payload.put("totalAmount", 100.0);

        mockMvc.perform(post("/api/orders/checkout")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(payload)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(username = "test@example.com")
    void testAddAddressWithInvalidPhoneReturns400() throws Exception {
        Address address = new Address();
        address.setRecipientName("John Doe");
        address.setPhone("invalid"); // Invalid phone
        address.setAddressLine1("House 123");
        address.setCity("City");
        address.setState("State");
        address.setPostalCode("12345");
        address.setCountry("India");

        mockMvc.perform(post("/api/addresses")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(address)))
                .andExpect(status().isBadRequest());
    }

    @Test
    @WithMockUser(username = "test@example.com")
    void testAddAddressWithInvalidPostalCodeReturns400() throws Exception {
        Address address = new Address();
        address.setRecipientName("John Doe");
        address.setPhone("1234567890"); 
        address.setAddressLine1("House 123");
        address.setCity("City");
        address.setState("State");
        address.setPostalCode("ABC"); // Invalid pin
        address.setCountry("India");

        mockMvc.perform(post("/api/addresses")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(address)))
                .andExpect(status().isBadRequest());
    }
}
