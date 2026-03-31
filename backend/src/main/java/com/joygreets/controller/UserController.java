package com.joygreets.controller;

import com.joygreets.entity.User;
import com.joygreets.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // 🔐 LOGIN

    @GetMapping("/login")
    public ResponseEntity<?> login(
            @RequestParam String userEmail,
            @RequestParam String password) {

        Optional<User> userOptional = userService.login(userEmail, password);

        if (userOptional.isEmpty()) {
            return ResponseEntity.status(401).body("Invalid email or password");
        }

        User user = userOptional.get();

        String token = "token_" + user.getId();

        Map<String, Object> response = Map.of(
                "token", token,
                "userId", user.getId(),
                "email", user.getUserEmail());

        return ResponseEntity.ok(response);
    }

    // 📝 REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            return ResponseEntity.ok(userService.register(user));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}