
package com.example.student_portal.service;

import com.example.student_portal.Entity.Exam;
import com.example.student_portal.Entity.Subject;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.ExamRepo;
import com.example.student_portal.Repo.subjectRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExamService {

    public final ExamRepo examRepo;
    public final subjectRepo subjectRepo;

    public String addExam(Integer subjectId, Exam exams) {

        Subject existingSubject = subjectRepo.findById(subjectId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + subjectId));

        exams.setSubject(existingSubject);
        examRepo.save(exams);

        return "Exam Added Successfully";
    }

    public List<Exam> getAllExam() {
        return examRepo.findAll();
    }

    public String updateExam(Integer id, Integer subjectId, Exam exams) {

        Exam existingExam = examRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Exam not found with ID: " + id));

        Subject existingSubject = subjectRepo.findById(subjectId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + subjectId));

        existingExam.setSubject(existingSubject);
        existingExam.setExamName(exams.getExamName());
        existingExam.setExamDate(exams.getExamDate());
        existingExam.setStartTime(exams.getStartTime());
        existingExam.setEndTime(exams.getEndTime());
        existingExam.setExamType(exams.getExamType());
        existingExam.setYear(exams.getYear());
        existingExam.setSem(exams.getSem());

        examRepo.save(existingExam);

        return "Updated Successfully";
    }

    public String DelExam(Integer id) {

        Exam existingExam = examRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Exam not found with ID: " + id));

        examRepo.delete(existingExam);

        return "Deleted Successfully";
    }

    public List<Exam> getExamsBySubject(Integer subjectId) {

        subjectRepo.findById(subjectId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + subjectId));

        return examRepo.findBySubject_SubjectId(subjectId);
    }
}
