
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.Fee;
import com.example.student_portal.service.FeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/fee")
public class FeeController {

    private final FeeService feeService;

    @PostMapping("/add/{studentId}")
    public ResponseEntity<String> addFee(
            @PathVariable Integer studentId,
            @Valid @RequestBody Fee fees) {

        String result = feeService.addFee(studentId, fees);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/read")
    public ResponseEntity<List<Fee>> getAllFees() {
        return ResponseEntity.ok(feeService.getAllFees());
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Fee>> getFeeByStudent(
            @PathVariable Integer studentId) {

        return ResponseEntity.ok(feeService.getFeeByStudent(studentId));
    }

    @PutMapping("/update/{feeId}")
    public ResponseEntity<String> updateFee(
            @PathVariable Integer feeId,
            @Valid @RequestBody Fee fees) {

        String result = feeService.updateFee(feeId, fees);
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/delete/{feeId}")
    public ResponseEntity<String> deleteFee(
            @PathVariable Integer feeId) {

        String result = feeService.deleteFee(feeId);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/myFees")
    public ResponseEntity<List<Fee>> getMyFees(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(feeService.getMyFees(email));
    }
}
