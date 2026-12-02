
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.DTO.PaymentRequest;
import com.example.student_portal.Entity.Payment;
import com.example.student_portal.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/payment")
public class PaymentController {

    private final PaymentService paymentService;

    // Add Payment

    @PostMapping("/add/{feeId}")
    public ResponseEntity<String> addPayment(
            @PathVariable Integer feeId,
            @Valid @RequestBody PaymentRequest request) {

        Payment payment = new Payment();
        payment.setAmount(request.getAmount());
        payment.setPaymentDate(request.getPaymentDate());
        payment.setPaymentMethod(request.getPaymentMethod());

        String result = paymentService.addPayment(feeId, payment);

        return ResponseEntity.ok(result);
    }

    // Get All Payments
    @GetMapping("/read")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentService.getAllPayments());
    }

    // Get Payments By Fee ID
    @GetMapping("/fee/{feeId}")
    public ResponseEntity<List<Payment>> getPaymentsByFee(
            @PathVariable Integer feeId) {
        return ResponseEntity.ok(paymentService.getPaymentsByFee(feeId));
    }

    // Get Payments By Student ID
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Payment>> getPaymentsByStudent(
            @PathVariable Integer studentId) {
        return ResponseEntity.ok(paymentService.getPaymentsByStudent(studentId));
    }

    // Get My Payments
    @GetMapping("/myPayments")
    public ResponseEntity<List<Payment>> getMyPayments(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(paymentService.getMyPayments(email));
    }
}
