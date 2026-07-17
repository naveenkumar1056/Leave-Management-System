package com.leave.app.service.impl;

import com.leave.app.dto.request.LoginRequest;
import com.leave.app.dto.request.RegisterRequest;
import com.leave.app.dto.response.LoginResponse;
import com.leave.app.entity.Role;
import com.leave.app.entity.User;
import com.leave.app.exception.ResourceNotFoundException;
import com.leave.app.repository.UserRepository;
import com.leave.app.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public LoginResponse login(LoginRequest loginRequest) {
        // Authentication is handled by Spring Security's AuthenticationManager in the controller
        // Here we just fetch the user to construct the response payload
        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + loginRequest.getEmail()));

        return LoginResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .role(user.getRole().name())
                .message("Login successful")
                .build();
    }

    @Override
    public LoginResponse register(RegisterRequest registerRequest) {
        if (userRepository.findByEmail(registerRequest.getEmail()).isPresent()) {
            throw new IllegalArgumentException("An account with this email already exists");
        }

        User user = User.builder()
                .name(registerRequest.getName())
                .email(registerRequest.getEmail())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .role(Role.EMPLOYEE)
                .build();

        User savedUser = userRepository.save(user);

        return LoginResponse.builder()
                .id(savedUser.getId())
                .name(savedUser.getName())
                .role(savedUser.getRole().name())
                .message("Registration successful")
                .build();
    }
}
