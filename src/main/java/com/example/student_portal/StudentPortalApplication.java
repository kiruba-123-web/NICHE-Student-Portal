
package com.example.student_portal;

import com.example.student_portal.Entity.Login;
import com.example.student_portal.Repo.LoginRepo;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class StudentPortalApplication {

	public static void main(String[] args) {
		DatabaseConnectionCheck.check();
		SpringApplication.run(StudentPortalApplication.class, args);
	}

	@Bean
	CommandLineRunner createFirstAdmin(
			LoginRepo loginRepo,
			PasswordEncoder passwordEncoder
	) {
		return args -> {
			String email = System.getenv("kirubasuresh@gmail.com");
			String password = System.getenv("Kiruba@123");

			if (email == null || email.isBlank()
					|| password == null || password.isBlank()) {
				System.out.println("Admin setup skipped: environment variables missing.");
				return;
			}

			if (loginRepo.findByEmail(email).isEmpty()) {
				Login admin = new Login();
				admin.setEmail(email);
				admin.setPassword(passwordEncoder.encode(password));
				admin.setRole("ADMIN");

				loginRepo.save(admin);
				System.out.println("First ADMIN account created successfully.");
			} else {
				System.out.println("ADMIN account already exists.");
			}
		};
	}
}




	}

