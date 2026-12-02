
package com.example.student_portal.service;

import com.example.student_portal.Entity.Login;
import com.example.student_portal.Entity.StudentDetails;
import com.example.student_portal.Repo.LoginRepo;
import com.example.student_portal.Repo.StudentDetailsRepo;
import com.example.student_portal.Exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentDetailsService {

    public final StudentDetailsRepo stddetails;
    public final LoginRepo logindetails;

    public String StdDetails(Integer id, StudentDetails studentDetails) {

        Login login = logindetails.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + id));

        StudentDetails existingDetails =
                stddetails.findByLogin_Id(id).orElse(null);

        if (existingDetails != null) {
            return "Student details already saved";
        }

        studentDetails.setLogin(login);
        stddetails.save(studentDetails);

        return "Student details saved";
    }

    public List<StudentDetails> getAllStudent() {
        return stddetails.findAll();
    }

    public String updateStd(Integer id, StudentDetails newstddetails) {

        StudentDetails existingUser = stddetails.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student details not found with ID: " + id));

        existingUser.setName(newstddetails.getName());
        existingUser.setDept(newstddetails.getDept());
        existingUser.setEmail(newstddetails.getEmail());
        existingUser.setYear(newstddetails.getYear());
        existingUser.setSem(newstddetails.getSem());

        stddetails.save(existingUser);

        return "Student Details Updated";
    }

    public String deleteStud(Integer id) {

        StudentDetails existingUser = stddetails.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student details not found with ID: " + id));

        stddetails.delete(existingUser);

        return "Student Deleted";
    }

    public StudentDetails getMyProfile(String email) {

        return (StudentDetails) stddetails.findByLogin_Email(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student profile not found for email: " + email));
    }
}
