
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.Attendance;
import com.example.student_portal.service.AttendanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping("/mark/{studentId}/{subjectId}")
    public ResponseEntity<String> markAttendances(
            @PathVariable Integer studentId,
            @PathVariable Integer subjectId,
            @Valid @RequestBody Attendance attendance) {

        String result = attendanceService.markAttendance(
                studentId, subjectId, attendance);

        return ResponseEntity.ok(result);
    }

    @GetMapping("/read")
    public ResponseEntity<List<Attendance>> allAttendance() {
        return ResponseEntity.ok(attendanceService.getAllAttendance());
    }

    @GetMapping("/readStudent/{id}")
    public ResponseEntity<List<Attendance>> getOneStud(
            @PathVariable Integer id) {

        return ResponseEntity.ok(attendanceService.getoneStud(id));
    }

    @GetMapping("/readSubject/{id}")
    public ResponseEntity<List<Attendance>> getAllSubject(
            @PathVariable Integer id) {

        return ResponseEntity.ok(attendanceService.getSubjectAttendance(id));
    }

    @GetMapping("/percentage/{id}")
    public ResponseEntity<Double> calculateAttendance(
            @PathVariable Integer id) {

        return ResponseEntity.ok(attendanceService.calculateAttendance(id));
    }

    @GetMapping("/myAttendance")
    public ResponseEntity<List<Attendance>> getMyAttendance(
            Authentication authentication) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                attendanceService.getMyAttendance(email));
    }
}
