package com.example.elms.dto;

import lombok.Data;

import java.time.LocalDate;

/**
 * DTO for applying leave
 */
@Data
public class LeaveApplyRequest {

    private String leaveType;

    private LocalDate startDate;

    private LocalDate endDate;
}
