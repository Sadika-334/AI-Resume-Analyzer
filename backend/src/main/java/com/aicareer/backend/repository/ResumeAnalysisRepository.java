package com.aicareer.backend.repository;

import com.aicareer.backend.model.ResumeAnalysis;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ResumeAnalysisRepository
        extends MongoRepository<ResumeAnalysis, String> {
}