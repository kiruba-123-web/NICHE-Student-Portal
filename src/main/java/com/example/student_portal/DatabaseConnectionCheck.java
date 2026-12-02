package com.example.student_portal;

import java.sql.Connection;
import java.sql.DriverManager;

public class DatabaseConnectionCheck {

    public static void check() {
        try {
            String url = "jdbc:mysql://gateway01.ap-northeast-1.prod.aws.tidbcloud.com:4000/students?sslMode=VERIFY_IDENTITY";
            String username = "3FrBWTusYrkPr4T.root";
            String password = System.getenv("DB_PASSWORD");

            Connection connection =
                    DriverManager.getConnection(url, username, password);

            System.out.println("DATABASE CONNECTION SUCCESSFUL!");

            connection.close();

        } catch (Exception e) {
            System.out.println("DATABASE CONNECTION FAILED!");
            e.printStackTrace();
        }
    }
}