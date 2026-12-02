package com.example.student_portal.Repo;

import com.example.student_portal.Entity.Result;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ResultRepo extends JpaRepository<Result,Integer> {

    List<Result> findByLogin_Email(String email);
}
