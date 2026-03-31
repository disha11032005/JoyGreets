package com.joygreets.repository;

import com.joygreets.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByUserEmail(String userEmail);

    Optional<User> findByUserEmailAndPassword(String userEmail, String password);

    boolean existsByUserEmail(String userEmail);
}