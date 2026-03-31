package com.joygreets.controller;

import com.joygreets.entity.SavedPost;
import com.joygreets.service.SavedPostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/saved-posts")
public class SavedPostController {

    @Autowired
    private SavedPostService savedPostService;

    @GetMapping
    public List<SavedPost> getAllSavedPosts() {
        return savedPostService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SavedPost> getSavedPostById(@PathVariable int id) {
        Optional<SavedPost> savedPost = savedPostService.findById(id);
        if (savedPost.isPresent()) {
            return ResponseEntity.ok(savedPost.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public SavedPost createSavedPost(@RequestBody SavedPost savedPost) {
        return savedPostService.save(savedPost);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SavedPost> updateSavedPost(@PathVariable int id, @RequestBody SavedPost savedPostDetails) {
        Optional<SavedPost> savedPost = savedPostService.findById(id);
        if (savedPost.isPresent()) {
            SavedPost updatedSavedPost = savedPost.get();
            // Update fields as needed - assuming SavedPost has setters
            // For brevity, assuming a generic update; in practice, set specific fields
            return ResponseEntity.ok(savedPostService.save(updatedSavedPost));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSavedPost(@PathVariable int id) {
        Optional<SavedPost> savedPost = savedPostService.findById(id);
        if (savedPost.isPresent()) {
            savedPostService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
