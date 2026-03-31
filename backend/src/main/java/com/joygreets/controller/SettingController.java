package com.joygreets.controller;

import com.joygreets.entity.Setting;
import com.joygreets.service.SettingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/settings")
public class SettingController {

    @Autowired
    private SettingService settingService;

    @GetMapping
    public List<Setting> getAllSettings() {
        return settingService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Setting> getSettingById(@PathVariable int id) {
        Optional<Setting> setting = settingService.findById(id);
        if (setting.isPresent()) {
            return ResponseEntity.ok(setting.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public Setting createSetting(@RequestBody Setting setting) {
        return settingService.save(setting);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Setting> updateSetting(@PathVariable int id, @RequestBody Setting settingDetails) {
        Optional<Setting> setting = settingService.findById(id);
        if (setting.isPresent()) {
            Setting updatedSetting = setting.get();
            // Update fields as needed - assuming Setting has setters
            // For brevity, assuming a generic update; in practice, set specific fields
            return ResponseEntity.ok(settingService.save(updatedSetting));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSetting(@PathVariable int id) {
        Optional<Setting> setting = settingService.findById(id);
        if (setting.isPresent()) {
            settingService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
