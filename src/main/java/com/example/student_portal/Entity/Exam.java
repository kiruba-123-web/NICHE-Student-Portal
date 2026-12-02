package com.example.student_portal.Entity;

import jakarta.persistence.*;
import lombok.Data;


import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Data
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer examId;

    private String examName;

    private LocalDate examDate;

    private LocalTime startTime;

    private LocalTime endTime;

    private String examType;

    private Integer year;

    private Integer sem;

    @ManyToOne
    @JoinColumn(name="Subject_id")
    private Subject subject;
}
