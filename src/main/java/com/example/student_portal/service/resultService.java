
package com.example.student_portal.service;

import com.example.student_portal.Entity.Login;
import com.example.student_portal.Entity.Result;
import com.example.student_portal.Entity.Subject;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.LoginRepo;
import com.example.student_portal.Repo.ResultRepo;
import com.example.student_portal.Repo.subjectRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class resultService {

    private final ResultRepo resultRepo;
    private final LoginRepo loginRepo;
    private final subjectRepo subjectRepo;

    public String AddResult(Integer studentid, Integer subjectid, Result result) {

        Login login = loginRepo.findById(studentid)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + studentid));

        Subject subject = subjectRepo.findById(subjectid)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + subjectid));

        result.setLogin(login);
        result.setSubject(subject);
        result.setTotalMark(100);

        if (result.getMark() == null || result.getMark() < 0 || result.getMark() > 100) {
            return "Invalid marks";
        }

        if (result.getExamType() == null ||
                (!result.getExamType().equalsIgnoreCase("REGULAR") &&
                        !result.getExamType().equalsIgnoreCase("ARREAR"))) {

            return "Invalid Exam Type. Use REGULAR or ARREAR";
        }

        Double percentage = (result.getMark() * 100.0) / result.getTotalMark();

        result.setPercentage(percentage);

        if (result.getMark() > 40) {
            result.setResult("PASS");
        } else {
            result.setResult("FAIL");
        }

        resultRepo.save(result);

        return "Result Added successfully";
    }

    public Double calculateCGPA(Integer studentId) {

        Login login = loginRepo.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + studentId));

        List<Result> results = getOneStud(studentId);

        if (results.isEmpty()) {
            return 0.0;
        }

        Map<Integer, Result> latestResults = new HashMap<>();

        for (Result r : results) {

            Integer subjectId = r.getSubject().getSubjectId();

            Result previous = latestResults.get(subjectId);

            if (previous == null ||
                    r.getResultId() > previous.getResultId()) {

                latestResults.put(subjectId, r);
            }
        }

        double totalMarks = 0;
        double totalMaximumMarks = 0;

        for (Result r : latestResults.values()) {

            totalMarks += r.getMark();
            totalMaximumMarks += r.getTotalMark();
        }

        double percentage = (totalMarks / totalMaximumMarks) * 100;

        double cgpa = percentage / 10;

        return Math.round(cgpa * 100.0) / 100.0;
    }

    public Double calculateMyCGPA(String email) {

        Login student = loginRepo.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student not found"));

        return calculateCGPA(student.getId());
    }

    public List<Result> getAllStud() {
        return resultRepo.findAll();
    }

    public List<Result> getOneStud(Integer id) {

        Login login = loginRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with ID: " + id));

        return resultRepo.findAll().stream()
                .filter(r -> r.getLogin().getId().equals(id))
                .toList();
    }

    public List<Result> getMyResults(String email) {

        return resultRepo.findByLogin_Email(email);
    }


    public String deleteResult(Integer resultId) {

        Result result = resultRepo.findById(resultId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Result not found with ID: " + resultId));

        resultRepo.delete(result);

        return "Result deleted successfully";
    }
}
