package com.example.student_portal.Repo;

import com.example.student_portal.Entity.Exam;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExamRepo extends JpaRepository<Exam,Integer> {
    List<Exam> findBySubject_SubjectId(Integer subjectId);
}
