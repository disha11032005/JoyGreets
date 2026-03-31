package com.joygreets.service;

import com.joygreets.entity.WhatsAppTemplate;
import com.joygreets.repository.WhatsAppTemplateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WhatsAppTemplateService {

    @Autowired
    private WhatsAppTemplateRepository whatsAppTemplateRepository;

    public List<WhatsAppTemplate> findAll() {
        return whatsAppTemplateRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<WhatsAppTemplate> findById(int id) {
        return whatsAppTemplateRepository.findById(id);
    }

    public WhatsAppTemplate save(WhatsAppTemplate whatsAppTemplate) {
        return whatsAppTemplateRepository.save(whatsAppTemplate);
    }

    public void deleteById(int id) {
        whatsAppTemplateRepository.deleteById(id);
    }
}
