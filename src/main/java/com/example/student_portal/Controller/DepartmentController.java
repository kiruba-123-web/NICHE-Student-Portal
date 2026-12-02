package com.example.student_portal.Controller;


import com.example.student_portal.Entity.Department;
import com.example.student_portal.service.DepartmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping(value="/Department")
public class DepartmentController {

    public final DepartmentService departmentSer;

    @PostMapping(value="/adddept")
    public ResponseEntity<String> addDept(@Valid @RequestBody Department Dept){
        String result= departmentSer.addDepartment(Dept);
        return ResponseEntity.ok(result);
    }

    @GetMapping(value="/readDept")
    public ResponseEntity<List<Department>> getAll(){

        List<Department> result=departmentSer.getAllDep();
        return ResponseEntity.ok(result);
    }

    @PutMapping(value="/update/{id}")
    public ResponseEntity<String> updateDept(  @PathVariable Integer id, @Valid @RequestBody Department dept){
        String result=departmentSer.updateDep(id,dept);
        return ResponseEntity.ok(result);
    }

    @DeleteMapping(value="/delete/{id}")
    public ResponseEntity<String> delDept(@PathVariable Integer id){
        String result=departmentSer.delDep(id);
        return ResponseEntity.ok(result);
    }


}
