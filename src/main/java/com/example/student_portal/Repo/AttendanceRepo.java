package com.example.student_portal.Repo;


import com.example.student_portal.Entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepo extends JpaRepository<Attendance,Integer> {
    Optional<Attendance> findByLogin_IdAndSubject_SubjectIdAndAttendanceDate(
            Integer studentId, Integer subjectId, LocalDate attendanceDate);



    List<Attendance> findByLogin_Id(Integer studentId);





    List<Attendance> findBySubject_SubjectId(Integer id);

    List<Attendance> findByLogin_Email(String email);
}
