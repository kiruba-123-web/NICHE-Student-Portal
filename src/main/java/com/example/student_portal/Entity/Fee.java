
package com.example.student_portal.Entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Entity
@Data
public class Fee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer feeId;

    @NotNull(message = "Total fee is required")
    @DecimalMin(value = "0.01", message = "Total fee must be greater than zero")
    private Double totalFee;

    private Double paidAmount;

    private Double pendingAmount;

    @NotBlank(message = "Academic year is required")
    private String academicYear;

    @NotNull(message = "Semester is required")
    @Positive(message = "Semester must be positive")
    private Integer sem;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Login login;
}
