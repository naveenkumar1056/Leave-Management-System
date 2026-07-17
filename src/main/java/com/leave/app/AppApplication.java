package com.leave.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.leave.app.repository.UserRepository;
import com.leave.app.entity.Role;

@SpringBootApplication
public class AppApplication {

	public static void main(String[] args) {
		SpringApplication.run(AppApplication.class, args);
	}

	@Bean
	public CommandLineRunner initAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
			// Reset all existing users to EMPLOYEE
			userRepository.findAll().forEach(user -> {
				user.setRole(Role.EMPLOYEE);
				userRepository.save(user);
			});

			// Ensure admin@gmail.com exists and is an ADMIN
			userRepository.findByEmail("admin@gmail.com").ifPresentOrElse(
				admin -> {
					admin.setRole(Role.ADMIN);
					admin.setPassword(passwordEncoder.encode("admin123"));
					userRepository.save(admin);
				},
				() -> {
					com.leave.app.entity.User admin = com.leave.app.entity.User.builder()
						.name("Administrator")
						.email("admin@gmail.com")
						.password(passwordEncoder.encode("admin123"))
						.role(Role.ADMIN)
						.build();
					userRepository.save(admin);
				}
			);
		};
	}
}
