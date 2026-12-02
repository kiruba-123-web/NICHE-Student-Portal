package com.example.student_portal.Repo;

import com.example.student_portal.Entity.Fee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;


public interface FeeRepo extends JpaRepository<Fee,Integer> {

    List<Fee> findByLogin_id(Integer studentId);

    List<Fee> findByLogin_Email(String email);
}
