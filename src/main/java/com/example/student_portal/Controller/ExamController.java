


package com.example.student_portal.Controller;

import com.example.student_portal.Entity.Exam;
import com.example.student_portal.service.ExamService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

    @RestController
    @RequiredArgsConstructor
    @RequestMapping("/exam")
    public class ExamController {

        private final ExamService examService;

        // Add Exam
        @PostMapping("/add/{subjectId}")
        public ResponseEntity<String> addExam(
                @PathVariable Integer subjectId,
                @RequestBody Exam exam) {

            String result = examService.addExam(subjectId, exam);
            return ResponseEntity.ok(result);
        }

        // Get All Exams
        @GetMapping("/read")
        public ResponseEntity<List<Exam>> getAllExams() {

            List<Exam> result = examService.getAllExam();
            return ResponseEntity.ok(result);
        }

        // Update Exam
        @PutMapping("/update/{id}/{subjectId}")
        public ResponseEntity<String> updateExam(
                @PathVariable Integer id,
                @PathVariable Integer subjectId,
                @RequestBody Exam exam) {

            String result = examService.updateExam(id, subjectId, exam);
            return ResponseEntity.ok(result);
        }

        // Delete Exam
        @DeleteMapping("/delete/{id}")
        public ResponseEntity<String> deleteExam(
                @PathVariable Integer id) {

            String result = examService.DelExam(id);
            return ResponseEntity.ok(result);
        }

        // Get Exams By Subject
        @GetMapping("/subject/{subjectId}")
        public ResponseEntity<List<Exam>> getExamsBySubject(
                @PathVariable Integer subjectId) {

            List<Exam> result = examService.getExamsBySubject(subjectId);
            return ResponseEntity.ok(result);
        }
    }


