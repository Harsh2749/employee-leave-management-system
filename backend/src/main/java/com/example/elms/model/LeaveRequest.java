package com.example.elms.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

/**
 * Leave request document
 * Stored in MongoDB collection: leaves
 */
@Document(collection = "leaves")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveRequest {

    @Id
    private String id;

    private String employeeId;

    private String employeeName;

    private String leaveType; // e.g. SICK, CASUAL, PAID

    private LocalDate startDate;

    private LocalDate endDate;

    private String status; // PENDING, APPROVED, REJECTED
}
