package com.example.elms.controller;

import com.example.elms.dto.LeaveApplyRequest;
import com.example.elms.dto.LeaveStatusUpdateRequest;
import com.example.elms.model.Employee;
import com.example.elms.model.LeaveRequest;
import com.example.elms.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Leave management APIs
 */
@RestController
@RequestMapping("/api")
@CrossOrigin
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    /**
     * Employee applies for leave
     */
    @PostMapping("/employee/leaves")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<LeaveRequest> applyLeave(
            @RequestBody LeaveApplyRequest request,
            Authentication authentication
    ) {
        Employee employee = (Employee) authentication.getPrincipal();
        return ResponseEntity.ok(leaveService.applyLeave(employee, request));
    }

    /**
     * Employee views own leave requests
     */
    @GetMapping("/employee/leaves")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<List<LeaveRequest>> myLeaves(Authentication authentication) {
        Employee employee = (Employee) authentication.getPrincipal();
        return ResponseEntity.ok(leaveService.getMyLeaves(employee));
    }

    /**
     * Admin views all leave requests
     */
    @GetMapping("/admin/leaves")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<LeaveRequest>> getAllLeaves() {
        return ResponseEntity.ok(leaveService.getAllLeaves());
    }

    /**
     * Admin approves or rejects leave
     */
    @PutMapping("/admin/leaves/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LeaveRequest> updateLeaveStatus(
            @PathVariable String id,
            @RequestBody LeaveStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(
                leaveService.updateLeaveStatus(id, request.getStatus())
        );
    }
}
