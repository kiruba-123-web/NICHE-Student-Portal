
package com.example.student_portal.service;

import com.example.student_portal.Entity.Attendance;
import com.example.student_portal.Entity.Login;
import com.example.student_portal.Entity.Subject;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.AttendanceRepo;
import com.example.student_portal.Repo.LoginRepo;
import com.example.student_portal.Repo.subjectRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    public final AttendanceRepo attendanceRepo;
    public final LoginRepo loginRepo;
    public final subjectRepo subjectRepo;

    public String markAttendance(Integer studentid, Integer subjectid,
                                 Attendance attendance) {

        Login existingLogin = loginRepo.findById(studentid)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + studentid));

        Subject existingSubject = subjectRepo.findById(subjectid)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + subjectid));

        if (attendance.getStatus() == null ||
                (!attendance.getStatus().equalsIgnoreCase("PRESENT") &&
                        !attendance.getStatus().equalsIgnoreCase("ABSENT"))) {

            return "Invalid Attendance Status";
        }

        Optional<Attendance> existingAttendance =
                attendanceRepo.findByLogin_IdAndSubject_SubjectIdAndAttendanceDate(
                        studentid, subjectid, attendance.getAttendanceDate());

        if (existingAttendance.isPresent()) {

            Attendance oldAttendance = existingAttendance.get();

            oldAttendance.setStatus(attendance.getStatus());
            attendanceRepo.save(oldAttendance);

            return "Attendance Updated Successfully";
        }

        attendance.setLogin(existingLogin);
        attendance.setSubject(existingSubject);

        attendanceRepo.save(attendance);

        return "Added successfully";
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepo.findAll();
    }

    public List<Attendance> getoneStud(Integer id) {

        loginRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + id));

        return attendanceRepo.findByLogin_Id(id);
    }

    public List<Attendance> getSubjectAttendance(Integer id) {

        subjectRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + id));

        return attendanceRepo.findBySubject_SubjectId(id);
    }

    public Double calculateAttendance(Integer studentId) {

        loginRepo.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + studentId));

        List<Attendance> attendanceList =
                attendanceRepo.findByLogin_Id(studentId);

        if (attendanceList.isEmpty()) {
            return 0.0;
        }

        long totalClasses = attendanceList.size();

        long presentClasses = attendanceList.stream()
                .filter(a -> a.getStatus().equalsIgnoreCase("PRESENT"))
                .count();

        Double percentage = (presentClasses * 100.0) / totalClasses;

        return percentage;
    }

    public List<Attendance> getMyAttendance(String email) {
        return attendanceRepo.findByLogin_Email(email);
    }
}
