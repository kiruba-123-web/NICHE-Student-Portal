
package com.example.student_portal.Entity;

import java.time.LocalDate;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Entity
@Data
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer attendanceId;

    @NotNull(message = "Attendance date is required")
    private LocalDate attendanceDate;

    @NotNull(message = "Attendance status is required")
    @Pattern(regexp = "PRESENT|ABSENT",
            message = "Status must be PRESENT or ABSENT")
    private String status;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Login login;

    @ManyToOne
    @JoinColumn(name = "subject_id")
    private Subject subject;
}
