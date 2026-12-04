package com.aicareer.backend.repository;

import com.aicareer.backend.model.AnalysisHistory;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AnalysisHistoryRepository
        extends MongoRepository<AnalysisHistory, String> {
}