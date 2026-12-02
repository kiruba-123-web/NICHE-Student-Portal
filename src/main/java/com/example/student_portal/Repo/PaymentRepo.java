package com.example.student_portal.Repo;

import com.example.student_portal.Entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepo  extends JpaRepository<Payment,Integer> {
    List<Payment> findByFee_FeeId(Integer feeId);

    List<Payment> findByFee_Login_Id(Integer studentId);

    List<Payment> findByFee_Login_Email(String email);
}
