package com.example.student_portal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class StudentPortalApplication {

	public static void main(String[] args) {


		DatabaseConnectionCheck.check();
		SpringApplication.run(StudentPortalApplication.class, args);
	}




	}

