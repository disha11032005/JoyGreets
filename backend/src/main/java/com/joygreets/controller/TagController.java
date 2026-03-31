package com.joygreets.controller;

import com.joygreets.entity.Tag;
import com.joygreets.service.TagService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/tags")
public class TagController {

    @Autowired
    private TagService tagService;

    @GetMapping
    public List<Tag> getAllTags() {
        return tagService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tag> getTagById(@PathVariable int id) {
        Optional<Tag> tag = tagService.findById(id);
        if (tag.isPresent()) {
            return ResponseEntity.ok(tag.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public Tag createTag(@RequestBody TagRequest request) {
        Tag tag = new Tag();
        tag.setTagName(request.getTagName());
        tag.setUserId(13); // Match Contacts/Categories
        tag.setCreatedAt(java.time.LocalDateTime.now());
        tag.setUpdatedAt(java.time.LocalDateTime.now());
        tag.setActive(true);
        tag.setDefault(false);
        tag.setDeleted(false);
        return tagService.save(tag);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Tag> updateTag(@PathVariable int id, @RequestBody Tag tagDetails) {
        Optional<Tag> tag = tagService.findById(id);
        if (tag.isPresent()) {
            Tag updatedTag = tag.get();
            updatedTag.setTagName(tagDetails.getTagName());
            updatedTag.setUpdatedAt(java.time.LocalDateTime.now());
            return ResponseEntity.ok(tagService.save(updatedTag));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTag(@PathVariable int id) {
        Optional<Tag> tag = tagService.findById(id);
        if (tag.isPresent()) {
            tagService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}

class TagRequest {
    private String tagName;

    public String getTagName() {
        return tagName;
    }

    public void setTagName(String tagName) {
        this.tagName = tagName;
    }
}
