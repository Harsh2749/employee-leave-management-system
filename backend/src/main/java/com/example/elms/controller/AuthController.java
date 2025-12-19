package com.example.elms.controller;

import com.example.elms.dto.LoginRequest;
import com.example.elms.dto.SignupRequest;
import com.example.elms.model.Employee;
import com.example.elms.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Authentication APIs
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private AuthService authService;

    /**
     * Signup API
     */
    @PostMapping("/signup")
    public ResponseEntity<Employee> signup(@RequestBody SignupRequest request) {
        Employee employee = authService.signup(request);
        return ResponseEntity.ok(employee);
    }

    /**
     * Login API
     */
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
