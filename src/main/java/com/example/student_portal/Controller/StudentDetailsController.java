
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.StudentDetails;
import com.example.student_portal.service.StudentDetailsService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/studentDetails")
public class StudentDetailsController {

    private final StudentDetailsService stud;

    @PostMapping("/stud/{id}")
    public ResponseEntity<String> stddetails(
            @PathVariable Integer id,
            @Valid @RequestBody StudentDetails student) {

        String result = stud.StdDetails(id, student);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/readstud")
    public ResponseEntity<List<StudentDetails>> readStud() {

        List<StudentDetails> result = stud.getAllStudent();
        return ResponseEntity.ok(result);
    }

    @PutMapping("/updatestud/{id}")
    public ResponseEntity<String> updatedetails(
            @PathVariable Integer id,
            @Valid @RequestBody StudentDetails updatestud) {

        String result = stud.updateStd(id, updatestud);
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/deleteStud/{id}")
    public ResponseEntity<String> deleteDetails(
            @PathVariable Integer id) {

        String result = stud.deleteStud(id);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/myProfile")
    public ResponseEntity<StudentDetails> myProfile(
            Authentication authentication) {

        String email = authentication.getName();

        StudentDetails result = stud.getMyProfile(email);

        return ResponseEntity.ok(result);
    }
}
