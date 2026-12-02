
package com.example.student_portal.service;

import com.example.student_portal.Entity.Fee;
import com.example.student_portal.Entity.Login;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.FeeRepo;
import com.example.student_portal.Repo.LoginRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FeeService {

    public final FeeRepo feeRepo;
    public final LoginRepo loginRepo;

    public String addFee(Integer student_id, Fee fees) {

        Login existingUser = loginRepo.findById(student_id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + student_id));

        if (fees.getTotalFee() == null || fees.getTotalFee() <= 0) {
            return "Invalid Total Fee";
        }

        fees.setPaidAmount(0.0);
        fees.setPendingAmount(fees.getTotalFee());
        fees.setLogin(existingUser);

        feeRepo.save(fees);
        return "Add Successfully";
    }

    public List<Fee> getAllFees() {
        return feeRepo.findAll();
    }

    public List<Fee> getFeeByStudent(Integer studentId) {

        loginRepo.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + studentId));

        return feeRepo.findByLogin_id(studentId);
    }

    public String updateFee(Integer feeId, Fee fees) {

        Fee existingFees = feeRepo.findById(feeId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Fee not found with ID: " + feeId));

        if (existingFees.getPaidAmount() != null
                && existingFees.getPaidAmount() > 0) {
            return "Cannot Update Fee. Payment Already Made";
        }

        if (fees.getTotalFee() == null || fees.getTotalFee() <= 0) {
            return "Invalid Total Fee";
        }

        existingFees.setTotalFee(fees.getTotalFee());
        existingFees.setPendingAmount(fees.getTotalFee());

        feeRepo.save(existingFees);
        return "Fee Updated Successfully";
    }

    public String deleteFee(Integer feeId) {

        Fee existingFee = feeRepo.findById(feeId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Fee not found with ID: " + feeId));

        if (existingFee.getPaidAmount() != null
                && existingFee.getPaidAmount() > 0) {
            return "Cannot Delete Fee. Payment Already Made";
        }

        feeRepo.delete(existingFee);
        return "Fee Deleted Successfully";
    }

    public List<Fee> getMyFees(String email) {
        return feeRepo.findByLogin_Email(email);
    }
}
