
package com.example.student_portal.Entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Entity
@Data
public class Result {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer resultId;

    @NotNull(message = "Mark is required")
    @Min(value = 0, message = "Mark cannot be negative")
    @Max(value = 100, message = "Mark cannot exceed 100")
    private Integer mark;

    private Integer totalMark;

    private Double percentage;

    private String result;

    @NotNull(message = "Exam type is required")
    @Pattern(regexp = "REGULAR|ARREAR",
            message = "Exam type must be REGULAR or ARREAR")
    private String examType;

    @NotNull(message = "Exam name is required")
    @Pattern(
            regexp = "INTERNAL|MODEL|SEMESTER",
            message = "Exam name must be INTERNAL, MODEL or SEMESTER"
    )
    private String examName;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private Login login;

    @ManyToOne
    @JoinColumn(name = "subject_id")
    private Subject subject;
}
