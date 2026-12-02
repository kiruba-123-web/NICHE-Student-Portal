
package com.example.student_portal.service;

import com.example.student_portal.Entity.Subject;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.subjectRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class subjectServices {

    public final subjectRepo subjectRepo;

    public String addSubject(Subject subjects) {
        subjectRepo.save(subjects);
        return "Subjects added Successfully";
    }

    public List<Subject> getAllSubjects() {
        return subjectRepo.findAll();
    }

    public String updateSubject(Integer id, Subject subjects) {

        Subject existingSubject = subjectRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + id));

        existingSubject.setSubjectName(subjects.getSubjectName());
        existingSubject.setSem(subjects.getSem());
        existingSubject.setYear(subjects.getYear());
        existingSubject.setSubjectCode(subjects.getSubjectCode());

        subjectRepo.save(existingSubject);

        return "Updated successfully";
    }

    public String delSubject(Integer id) {

        Subject existingSubject = subjectRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Subject not found with ID: " + id));

        subjectRepo.delete(existingSubject);

        return "Deleted Successfully";
    }
}
