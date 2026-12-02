package com.example.student_portal.Repo;

import com.example.student_portal.Entity.StudentDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentDetailsRepo extends JpaRepository<StudentDetails,Integer> {

    Optional<StudentDetails> findByLogin_Id(Integer id);

    Optional<Object> findByLogin_Email(String email);
}
