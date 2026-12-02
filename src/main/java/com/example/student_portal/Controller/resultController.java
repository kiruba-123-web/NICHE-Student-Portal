
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.Result;
import com.example.student_portal.service.resultService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/Results")
public class resultController {

    private final resultService resultService;

    @PostMapping("/add/{studentId}/{subjectId}")
    public ResponseEntity<String> addResult(
            @PathVariable Integer studentId,
            @PathVariable Integer subjectId,
            @Valid @RequestBody Result result) {

        String response =
                resultService.AddResult(studentId, subjectId, result);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/cgpa/{studentId}")
    public ResponseEntity<Double> getCGPA(
            @PathVariable Integer studentId) {

        Double cgpa = resultService.calculateCGPA(studentId);
        return ResponseEntity.ok(cgpa);
    }

    @GetMapping("/read")
    public ResponseEntity<List<Result>> getAllResults() {
        return ResponseEntity.ok(resultService.getAllStud());
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Result>> getStudentResults(
            @PathVariable Integer studentId) {

        return ResponseEntity.ok(resultService.getOneStud(studentId));
    }

    @GetMapping("/myResults")
    public ResponseEntity<List<Result>> getMyResults(
            Authentication authentication) {

        String email = authentication.getName();
        List<Result> results = resultService.getMyResults(email);

        return ResponseEntity.ok(results);
    }


    @GetMapping("/myCGPA")
    public ResponseEntity<Double> getMyCGPA(Authentication authentication) {

        String email = authentication.getName();

        Double cgpa = resultService.calculateMyCGPA(email);

        return ResponseEntity.ok(cgpa);
    }


    @DeleteMapping("/delete/{resultId}")
    public ResponseEntity<String> deleteResult(
            @PathVariable Integer resultId) {

        String response = resultService.deleteResult(resultId);
        return ResponseEntity.ok(response);
    }

}
