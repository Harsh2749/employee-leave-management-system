package com.example.elms.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

/**
 * Employee document
 * Stored in MongoDB collection: employees
 */
@Document(collection = "employees")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    private String id;

    private String name;

    private String email;

    private String password; // stored as BCrypt hash

    private Role role; // ADMIN or EMPLOYEE
}
