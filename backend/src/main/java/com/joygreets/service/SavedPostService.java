package com.joygreets.service;

import com.joygreets.entity.SavedPost;
import com.joygreets.repository.SavedPostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SavedPostService {

    @Autowired
    private SavedPostRepository savedPostRepository;

    public List<SavedPost> findAll() {
        return savedPostRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<SavedPost> findById(int id) {
        return savedPostRepository.findById(id);
    }

    public SavedPost save(SavedPost savedPost) {
        return savedPostRepository.save(savedPost);
    }

    public void deleteById(int id) {
        savedPostRepository.deleteById(id);
    }
}
