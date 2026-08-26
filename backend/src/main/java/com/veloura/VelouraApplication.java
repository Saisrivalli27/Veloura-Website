package com.veloura;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import jakarta.annotation.PostConstruct;

@SpringBootApplication
public class VelouraApplication {

	public static void main(String[] args) {
		SpringApplication.run(VelouraApplication.class, args);
	}

}
