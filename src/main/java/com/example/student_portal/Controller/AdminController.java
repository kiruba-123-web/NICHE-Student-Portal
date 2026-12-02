
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.DTO.CreateUserRequest;
import com.example.student_portal.service.LoginService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {

    private final LoginService loginService;

    @PostMapping("/createUser")
    public ResponseEntity<Integer> createUser(
            @Valid @RequestBody CreateUserRequest request) {

       Integer result = loginService.createStaffAccount(request);

        return ResponseEntity.ok(result);
    }
}

