
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.Subject;
import com.example.student_portal.service.subjectServices;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/Subjects")
public class subjectController {

    private final subjectServices subjectServices;

    @PostMapping("/add")
    public ResponseEntity<String> addSubjects(
            @Valid @RequestBody Subject sub) {

        String result = subjectServices.addSubject(sub);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/read")
    public ResponseEntity<List<Subject>> readSubjects() {

        List<Subject> result = subjectServices.getAllSubjects();
        return ResponseEntity.ok(result);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateSubjects(
            @PathVariable Integer id,
            @Valid @RequestBody Subject sub) {

        String result = subjectServices.updateSubject(id, sub);
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> delSubjects(
            @PathVariable Integer id) {

        String result = subjectServices.delSubject(id);
        return ResponseEntity.ok(result);
    }
}
