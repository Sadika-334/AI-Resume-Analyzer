package com.aicareer.backend.controller;

import com.aicareer.backend.model.AnalysisHistory;
import com.aicareer.backend.repository.AnalysisHistoryRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = "http://localhost:5173")
public class HistoryController {

    @Autowired
    private AnalysisHistoryRepository historyRepository;

    // Get all analysis history
    @GetMapping
    public List<AnalysisHistory> getHistory() {
        return historyRepository.findAll();
    }

    // Get one analysis by ID
    @GetMapping("/{id}")
    public AnalysisHistory getAnalysis(@PathVariable String id) {

        return historyRepository.findById(id)
                .orElse(null);
    }

    // Delete one analysis
    @DeleteMapping("/{id}")
    public String deleteAnalysis(@PathVariable String id) {

        if (!historyRepository.existsById(id)) {
            return "Analysis not found";
        }

        historyRepository.deleteById(id);

        return "Analysis deleted successfully";
    }
}