
package com.example.student_portal.service;

import com.example.student_portal.Entity.Fee;
import com.example.student_portal.Entity.Payment;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.FeeRepo;
import com.example.student_portal.Repo.PaymentRepo;
import com.example.student_portal.Repo.LoginRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepo paymentRepo;
    private final FeeRepo feeRepo;
    private final LoginRepo loginRepo;


    @Transactional
    public String addPayment(Integer feeId, Payment payment) {

        Fee existingFee = feeRepo.findById(feeId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Fee not found with ID: " + feeId));

        if (payment.getAmount() == null || payment.getAmount() <= 0) {
            return "Invalid Payment Amount";
        }

        Double pendingAmount = existingFee.getPendingAmount() == null
                ? 0.0 : existingFee.getPendingAmount();

        if (payment.getAmount() > pendingAmount) {
            return "Payment Exceeds Pending Amount";
        }

        if (payment.getPaymentDate() == null) {
            return "Payment Date Required";
        }

        if (payment.getPaymentDate().isAfter(java.time.LocalDate.now())) {
            return "Payment Date Cannot Be in the Future";
        }

        if (payment.getPaymentMethod() == null ||
                payment.getPaymentMethod().isBlank()) {
            return "Payment Method Required";
        }

        payment.setFee(existingFee);
        payment.setPaymentStatus("SUCCESS");

        // Do not accept transaction ID from the client
        payment.setTransactionId(null);

        Double paidAmount = existingFee.getPaidAmount() == null
                ? 0.0 : existingFee.getPaidAmount();

        existingFee.setPaidAmount(paidAmount + payment.getAmount());

        existingFee.setPendingAmount(
                existingFee.getTotalFee() - existingFee.getPaidAmount()
        );

        paymentRepo.save(payment);
        feeRepo.save(existingFee);

        return "Payment Added Successfully";
    }


    public List<Payment> getAllPayments() {
        return paymentRepo.findAll();
    }

    public List<Payment> getPaymentsByFee(Integer feeId) {

        feeRepo.findById(feeId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Fee not found with ID: " + feeId));

        return paymentRepo.findByFee_FeeId(feeId);
    }

    public List<Payment> getPaymentsByStudent(Integer studentId) {

        loginRepo.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + studentId));

        return paymentRepo.findByFee_Login_Id(studentId);
    }

    public List<Payment> getMyPayments(String email) {
        return paymentRepo.findByFee_Login_Email(email);
    }
}
