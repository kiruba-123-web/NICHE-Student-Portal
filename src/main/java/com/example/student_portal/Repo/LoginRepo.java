package com.example.student_portal.Repo;

import com.example.student_portal.Entity.Login;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LoginRepo extends JpaRepository<Login,Integer> {





    Optional<Login> findByEmail(String email);


}
