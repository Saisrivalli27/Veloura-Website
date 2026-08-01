package com.veloura.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // Disable CSRF for stateless REST APIs
            .cors(cors -> cors.configure(http))
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/collections/**").permitAll()
                .requestMatchers("/api/products/**").permitAll()
                .requestMatchers("/oauth2/**").permitAll()
                .anyRequest().authenticated()
            );
            // .oauth2Login(oauth2 -> oauth2
            //     // We'll configure success/failure handlers here later when we bridge OAuth to JWT
            //     .authorizationEndpoint(endpoint -> endpoint.baseUri("/oauth2/authorize"))
            //     .redirectionEndpoint(endpoint -> endpoint.baseUri("/oauth2/callback/*"))
            // );
            
        return http.build();
    }
}
