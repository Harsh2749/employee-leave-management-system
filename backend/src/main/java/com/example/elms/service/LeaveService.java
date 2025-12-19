package com.example.elms.service;

import com.example.elms.dto.LeaveApplyRequest;
import com.example.elms.model.Employee;
import com.example.elms.model.LeaveRequest;
import com.example.elms.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Business logic for Leave Management
 */
@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    /**
     * Employee applies for leave
     */
    public LeaveRequest applyLeave(Employee employee, LeaveApplyRequest request) {

        LeaveRequest leave = LeaveRequest.builder()
                .employeeId(employee.getId())
                .employeeName(employee.getName())
                .leaveType(request.getLeaveType())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .status("PENDING")
                .build();

        return leaveRepository.save(leave);
    }

    /**
     * Employee views own leave requests
     */
    public List<LeaveRequest> getMyLeaves(Employee employee) {
        return leaveRepository.findByEmployeeId(employee.getId());
    }

    /**
     * Admin views all leave requests
     */
    public List<LeaveRequest> getAllLeaves() {
        return leaveRepository.findAll();
    }

    /**
     * Admin approves or rejects leave
     */
    public LeaveRequest updateLeaveStatus(String leaveId, String status) {

        LeaveRequest leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new RuntimeException("Leave request not found"));

        leave.setStatus(status);

        return leaveRepository.save(leave);
    }
}
