package com.joygreets.service;

import com.joygreets.entity.Template;
import com.joygreets.repository.TemplateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TemplateService {

    @Autowired
    private TemplateRepository templateRepository;

    public List<Template> findAll() {
        return templateRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<Template> findById(int id) {
        return templateRepository.findById(id);
    }

    public Template save(Template template) {
        return templateRepository.save(template);
    }

    public void deleteById(int id) {
        templateRepository.deleteById(id);
    }
}
