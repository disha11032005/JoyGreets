package com.joygreets.service;

import com.joygreets.entity.Setting;
import com.joygreets.repository.SettingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SettingService {

    @Autowired
    private SettingRepository settingRepository;

    public List<Setting> findAll() {
        return settingRepository.findAll();
    }

    @SuppressWarnings("null")
    public Optional<Setting> findById(int id) {
        return settingRepository.findById(id);
    }

    public Setting save(Setting setting) {
        return settingRepository.save(setting);
    }

    public void deleteById(int id) {
        settingRepository.deleteById(id);
    }
}
