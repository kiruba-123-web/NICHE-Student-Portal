
package com.example.student_portal.Controller;

import com.example.student_portal.Entity.DTO.CreateUserRequest;
import com.example.student_portal.Entity.DTO.LoginRequest;
import com.example.student_portal.service.LoginService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/register")
public class LoginController {

    private final LoginService loginService;

    // Student and Admin Login
    @PostMapping("/login")
    public ResponseEntity<String> LoginController(
            @Valid @RequestBody LoginRequest loginRequest) {

        String result = loginService.LoginStd(
                loginRequest.getEmail(),
                loginRequest.getPassword()
        );

        return ResponseEntity.ok(result);
    }

    // Create Student Account (Admin only)
    @PostMapping("/createAccount")
    public ResponseEntity<Integer> createAccount(
            @Valid @RequestBody CreateUserRequest request) {

        Integer result = loginService.createStaffAccount(request);

        return ResponseEntity.ok(result);
    }
}
