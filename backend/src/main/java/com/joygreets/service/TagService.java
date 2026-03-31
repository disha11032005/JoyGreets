package com.joygreets.service;

import com.joygreets.entity.Tag;
import com.joygreets.repository.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TagService {

    @Autowired
    private TagRepository tagRepository;

    public List<Tag> findAll() {
        return tagRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<Tag> findById(int id) {
        return tagRepository.findById(id);
    }

    public Tag save(Tag tag) {
        return tagRepository.save(tag);
    }

    public void deleteById(int id) {
        tagRepository.deleteById(id);
    }
}
