package com.example.elms.repository;

import com.example.elms.model.Employee;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

/**
 * Repository for Employee collection
 */
public interface EmployeeRepository extends MongoRepository<Employee, String> {

    // Used for login
    Optional<Employee> findByEmail(String email);

    // Used to check duplicate signup
    boolean existsByEmail(String email);
}
