package com.leave.app.service;

import com.leave.app.dto.request.LoginRequest;
import com.leave.app.dto.request.RegisterRequest;
import com.leave.app.dto.response.LoginResponse;

public interface AuthService {

    LoginResponse login(LoginRequest loginRequest);

    LoginResponse register(RegisterRequest registerRequest);
}
