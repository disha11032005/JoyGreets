package com.joygreets.controller;

import com.joygreets.entity.Log;
import com.joygreets.service.LogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/logs")
public class LogController {

    @Autowired
    private LogService logService;

    @GetMapping
    public List<Log> getAllLogs() {
        return logService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Log> getLogById(@PathVariable int id) {
        Optional<Log> log = logService.findById(id);
        if (log.isPresent()) {
            return ResponseEntity.ok(log.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public Log createLog(@RequestBody Log log) {
        return logService.save(log);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Log> updateLog(@PathVariable int id, @RequestBody Log logDetails) {
        Optional<Log> log = logService.findById(id);
        if (log.isPresent()) {
            Log updatedLog = log.get();
            // Update fields as needed - assuming Log has setters
            // For brevity, assuming a generic update; in practice, set specific fields
            return ResponseEntity.ok(logService.save(updatedLog));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLog(@PathVariable int id) {
        Optional<Log> log = logService.findById(id);
        if (log.isPresent()) {
            logService.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
