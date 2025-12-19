package com.example.elms.dto;

import com.example.elms.model.Role;
import lombok.Data;

/**
 * DTO for user signup request
 */
@Data
public class SignupRequest {

    private String name;

    private String email;

    private String password;

    private Role role; // ADMIN or EMPLOYEE
}
