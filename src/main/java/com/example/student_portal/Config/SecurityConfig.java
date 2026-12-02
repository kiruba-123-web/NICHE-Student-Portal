
package com.example.student_portal.Config;

import com.example.student_portal.JWT.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // CORS Configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();


        configuration.setAllowedOrigins(
                List.of(
                        "http://localhost:5173",
                        "http://localhost:3000",
                        "http://127.0.0.1:5500",
                        "http://localhost:5500",
                        "https://niche-student-portal-frontend.vercel.app"
                )
        );


        configuration.setAllowedMethods(
                List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS")
        );

        configuration.setAllowedHeaders(
                List.of("Authorization", "Content-Type")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )

                .authorizeHttpRequests(auth -> auth

                        // Login and Account Creation
                        .requestMatchers("/register/login").permitAll()
                        .requestMatchers("/register/createAccount").hasRole("ADMIN")

                        // Student Details
                        .requestMatchers("/studentDetails/myProfile")
                        .hasRole("STUDENT")

                        .requestMatchers("/studentDetails/readstud")
                        .hasRole("ADMIN")

                        .requestMatchers(
                                "/studentDetails/stud/**",
                                "/studentDetails/updatestud/**",
                                "/studentDetails/deleteStud/**"
                        ).hasRole("ADMIN")

                        // My CGPA
                        .requestMatchers("/Results/myCGPA")
                        .hasRole("STUDENT")


                        .requestMatchers("/Results/delete/**").hasRole("ADMIN")

                        // Subjects
                        .requestMatchers("/Subjects/read")
                        .hasAnyRole("ADMIN", "STUDENT")

                        .requestMatchers(
                                "/Subjects/add",
                                "/Subjects/update/**",
                                "/Subjects/delete/**"
                        ).hasRole("ADMIN")

                        // Department
                        .requestMatchers("/Department/readDept")
                        .hasAnyRole("ADMIN", "STUDENT")

                        .requestMatchers(
                                "/Department/adddept",
                                "/Department/update/**",
                                "/Department/delete/**"
                        ).hasRole("ADMIN")

                        // Results
                        .requestMatchers("/Results/myResults")
                        .hasRole("STUDENT")

                        .requestMatchers(
                                "/Results/read",
                                "/Results/student/**",
                                "/Results/cgpa/**",
                                "/Results/add/**"
                        ).hasRole("ADMIN")

                        // Attendance
                        .requestMatchers("/attendance/myAttendance")
                        .hasRole("STUDENT")

                        .requestMatchers(
                                "/attendance/read",
                                "/attendance/readStudent/**",
                                "/attendance/readSubject/**",
                                "/attendance/percentage/**",
                                "/attendance/mark/**"
                        ).hasRole("ADMIN")

                        // Fee
                        .requestMatchers("/fee/myFees")
                        .hasRole("STUDENT")

                        .requestMatchers(
                                "/fee/add/**",
                                "/fee/read",
                                "/fee/student/**",
                                "/fee/update/**",
                                "/fee/delete/**"
                        ).hasRole("ADMIN")

                        // Payment
                        .requestMatchers("/payment/myPayments")
                        .hasRole("STUDENT")

                        .requestMatchers(
                                "/payment/add/**",
                                "/payment/read",
                                "/payment/fee/**",
                                "/payment/student/**"
                        ).hasRole("ADMIN")

                        // Exam
                        .requestMatchers(
                                "/exam/add/**",
                                "/exam/update/**",
                                "/exam/delete/**"
                        ).hasRole("ADMIN")

                        .requestMatchers(
                                "/exam/read",
                                "/exam/subject/**"
                        ).hasAnyRole("ADMIN", "STUDENT")

                        // Admin APIs
                        .requestMatchers("/admin/**")
                        .hasRole("ADMIN")

                        // Student APIs
                        .requestMatchers("/student/**")
                        .hasAnyRole("ADMIN", "STUDENT")

                                // Allow backend homepage
                                .requestMatchers("/").permitAll()

// All other APIs
                                .anyRequest().authenticated()

                )

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }
}
