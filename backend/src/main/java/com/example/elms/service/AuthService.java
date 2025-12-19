package com.example.elms.service;

import com.example.elms.config.JwtUtil;
import com.example.elms.dto.LoginRequest;
import com.example.elms.dto.SignupRequest;
import com.example.elms.model.Employee;
import com.example.elms.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * Handles authentication logic (signup & login)
 */
@Service
public class AuthService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Signup new user
     */
    public Employee signup(SignupRequest request) {

        if (employeeRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        Employee employee = Employee.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .build();

        return employeeRepository.save(employee);
    }

    /**
     * Login user and return JWT token
     */
    public Map<String, String> login(LoginRequest request) {

        Employee employee = employeeRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new BadCredentialsException("Invalid email or password")
                );

        if (!passwordEncoder.matches(request.getPassword(), employee.getPassword())) {
            throw new BadCredentialsException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(employee.getEmail());

        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", employee.getRole().name());

        return response;
    }
}
