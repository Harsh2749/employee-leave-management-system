package com.example.elms.repository;

import com.example.elms.model.LeaveRequest;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

/**
 * Repository for LeaveRequest collection
 */
public interface LeaveRepository extends MongoRepository<LeaveRequest, String> {

    // Get all leaves applied by an employee
    List<LeaveRequest> findByEmployeeId(String employeeId);
}
