
package com.example.student_portal.Entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Entity
@Data
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer subjectId;

    @NotBlank(message = "Subject name is required")
    @Size(max = 100)
    private String subjectName;

    @NotBlank(message = "Subject code is required")
    @Size(max = 20)
    @Column(unique = true)
    private String subjectCode;

    @NotBlank(message = "Year is required")
    private String year;

    @NotBlank(message = "Semester is required")
    private String sem;
}
