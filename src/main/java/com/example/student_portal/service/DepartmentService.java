
package com.example.student_portal.service;

import com.example.student_portal.Entity.Department;
import com.example.student_portal.Exception.ResourceNotFoundException;
import com.example.student_portal.Repo.DepartmentRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    public final DepartmentRepo departmentRepo;

    public String addDepartment(Department dep) {

        departmentRepo.save(dep);
        return "Department Added Successfully";
    }

    public List<Department> getAllDep() {
        return departmentRepo.findAll();
    }

    public String updateDep(Integer id, Department dep) {

        Department existingDep = departmentRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Department not found with ID: " + id));

        existingDep.setDepartmentName(dep.getDepartmentName());
        existingDep.setDescription(dep.getDescription());

        departmentRepo.save(existingDep);
        return "Department Updated Successfully";
    }

    public String delDep(Integer id) {

        Department existingDep = departmentRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Department not found with ID: " + id));

        departmentRepo.delete(existingDep);
        return "Department Deleted Successfully";
    }
}
