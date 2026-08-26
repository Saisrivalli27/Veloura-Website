package com.veloura.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.veloura.config.JwtAuthenticationFilter;
import com.veloura.config.JwtService;
import com.veloura.config.SecurityConfig;
import com.veloura.entity.CartItem;
import com.veloura.entity.User;
import com.veloura.repository.CartItemRepository;
import com.veloura.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.Optional;
import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(CartController.class)
@Import(SecurityConfig.class)
public class CartControllerSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private CartItemRepository cartItemRepository;

    @MockBean
    private UserRepository userRepository;

    @MockBean
    private JwtService jwtService;

    @MockBean
    private UserDetailsService userDetailsService;

    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter; // Ignore real jwt filter

    @BeforeEach
    void setUp() {
        User mockUser = new User();
        mockUser.setId(UUID.randomUUID());
        mockUser.setEmail("user1@example.com");
        Mockito.when(userRepository.findByEmail("user1@example.com")).thenReturn(Optional.of(mockUser));
        Mockito.when(cartItemRepository.findByUserId(mockUser.getId().toString())).thenReturn(new ArrayList<>());
    }

    @Test
    void testUnauthenticatedAccessReturns401() throws Exception {
        mockMvc.perform(get("/api/cart")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isUnauthorized()); // Or 403 Forbidden depending on spring sec version
    }

    @Test
    @WithMockUser(username = "user1@example.com")
    void testAuthenticatedUserCanAccessTheirCart() throws Exception {
        mockMvc.perform(get("/api/cart")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    @WithMockUser(username = "user1@example.com")
    void testAddValidVariantToCart() throws Exception {
        String payload = """
                {
                    "productId": "prod123",
                    "name": "Classic T-Shirt",
                    "price": 25.0,
                    "variant": "Size: M, Color: Black",
                    "quantity": 1,
                    "selected": true
                }
                """;

        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/cart/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
                .andExpect(status().isOk());
    }

    @Test
    void testUnauthenticatedAddCartReturns401() throws Exception {
        String payload = """
                {
                    "productId": "prod123",
                    "name": "Classic T-Shirt"
                }
                """;

        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post("/api/cart/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
                .andExpect(status().isUnauthorized());
    }

}
