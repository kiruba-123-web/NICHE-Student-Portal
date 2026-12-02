
package com.example.student_portal.service;

import com.example.student_portal.Entity.DTO.CreateUserRequest;
import com.example.student_portal.Entity.Login;
import com.example.student_portal.Repo.LoginRepo;
import com.example.student_portal.JWT.JwtService;
import com.example.student_portal.Exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LoginService {

    private final LoginRepo loginRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    // Login
    public String LoginStd(String email, String password) {

        Login user = loginRepo.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Invalid Email or Password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid Email or Password");
        }

        return jwtService.generateToken(
                user.getEmail(),
                user.getRole()
        );
    }

    // Create Student Account (Admin only)
    public Integer createStaffAccount(CreateUserRequest request) {

        if (loginRepo.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email Already Exists");
        }

        Login user = new Login();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("STUDENT");

        Login savedUser = loginRepo.save(user);

        return savedUser.getId();
    }
}
