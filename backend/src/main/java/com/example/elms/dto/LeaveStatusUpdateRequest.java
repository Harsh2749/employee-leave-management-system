package com.example.elms.dto;

import lombok.Data;

/**
 * DTO for approving/rejecting leave
 */
@Data
public class LeaveStatusUpdateRequest {

    private String status; // APPROVED or REJECTED
}
