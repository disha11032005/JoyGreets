package com.joygreets.service;

import com.joygreets.entity.SocialMedia;
import com.joygreets.repository.SocialMediaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SocialMediaService {

    @Autowired
    private SocialMediaRepository socialMediaRepository;

    public List<SocialMedia> findAll() {
        return socialMediaRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<SocialMedia> findById(int id) {
        return socialMediaRepository.findById(id);
    }

    public SocialMedia save(SocialMedia socialMedia) {
        return socialMediaRepository.save(socialMedia);
    }

    public void deleteById(int id) {
        socialMediaRepository.deleteById(id);
    }
}
