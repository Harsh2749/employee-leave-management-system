package com.example.elms.seed;

import com.example.elms.model.Employee;
import com.example.elms.model.LeaveRequest;
import com.example.elms.model.Role;
import com.example.elms.repository.EmployeeRepository;
import com.example.elms.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Seeds initial data into MongoDB
 * Runs only if collections are empty
 */
@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        // Seed employees only if DB is empty
        if (employeeRepository.count() == 0) {

            Employee admin = Employee.builder()
                    .name("Admin User")
                    .email("admin@elms.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build();

            Employee emp1 = Employee.builder()
                    .name("John Employee")
                    .email("john@elms.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.EMPLOYEE)
                    .build();

            Employee emp2 = Employee.builder()
                    .name("Jane Employee")
                    .email("jane@elms.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(Role.EMPLOYEE)
                    .build();

            employeeRepository.save(admin);
            employeeRepository.save(emp1);
            employeeRepository.save(emp2);

            // Seed leave requests
            leaveRepository.save(
                    LeaveRequest.builder()
                            .employeeId(emp1.getId())
                            .employeeName(emp1.getName())
                            .leaveType("SICK")
                            .startDate(LocalDate.now().minusDays(2))
                            .endDate(LocalDate.now())
                            .status("APPROVED")
                            .build()
            );

            leaveRepository.save(
                    LeaveRequest.builder()
                            .employeeId(emp2.getId())
                            .employeeName(emp2.getName())
                            .leaveType("CASUAL")
                            .startDate(LocalDate.now().plusDays(1))
                            .endDate(LocalDate.now().plusDays(3))
                            .status("PENDING")
                            .build()
            );

            System.out.println("✅ Sample employees and leaves seeded");
        }
    }
}
