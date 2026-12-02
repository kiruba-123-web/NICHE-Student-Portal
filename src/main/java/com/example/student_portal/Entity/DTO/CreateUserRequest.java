
package com.example.student_portal.Entity.DTO;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class CreateUserRequest {

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email")
    private String email;

    @NotBlank(message = "Password is required")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9\\s]).{8,}$",
            message = "Password must contain at least 8 characters, uppercase, lowercase and special character"
    )
    private String password;

    @NotBlank(message = "Role is required")
    @Pattern(
            regexp = "STUDENT",
            message = "Role must be STUDENT"
    )
    private String role;
}
