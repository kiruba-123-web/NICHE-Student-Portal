package com.example.student_portal.Repo;

import com.example.student_portal.Entity.StudentDetails;
import com.example.student_portal.Entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface subjectRepo extends JpaRepository<Subject,Integer> {
}
