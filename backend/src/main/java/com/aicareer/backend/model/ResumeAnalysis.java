package com.aicareer.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "resume_analysis")
public class ResumeAnalysis {

    @Id
    private String id;

    private String fileName;

    private int atsScore;

    private List<String> strengths;

    private List<String> missingSkills;

    private List<String> suggestions;

    private List<String> jobRoles;

    private ScoreBreakdown scoreBreakdown;


    // Default Constructor
    public ResumeAnalysis() {
    }


    // Full Constructor
    public ResumeAnalysis(
            String fileName,
            int atsScore,
            List<String> strengths,
            List<String> missingSkills,
            List<String> suggestions,
            List<String> jobRoles,
            ScoreBreakdown scoreBreakdown) {

        this.fileName = fileName;
        this.atsScore = atsScore;
        this.strengths = strengths;
        this.missingSkills = missingSkills;
        this.suggestions = suggestions;
        this.jobRoles = jobRoles;
        this.scoreBreakdown = scoreBreakdown;
    }


    // Getters

    public String getId() {
        return id;
    }

    public String getFileName() {
        return fileName;
    }

    public int getAtsScore() {
        return atsScore;
    }

    public List<String> getStrengths() {
        return strengths;
    }

    public List<String> getMissingSkills() {
        return missingSkills;
    }

    public List<String> getSuggestions() {
        return suggestions;
    }

    public List<String> getJobRoles() {
        return jobRoles;
    }

    public ScoreBreakdown getScoreBreakdown() {
        return scoreBreakdown;
    }


    // Setters

    public void setId(String id) {
        this.id = id;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public void setAtsScore(int atsScore) {
        this.atsScore = atsScore;
    }

    public void setStrengths(List<String> strengths) {
        this.strengths = strengths;
    }

    public void setMissingSkills(List<String> missingSkills) {
        this.missingSkills = missingSkills;
    }

    public void setSuggestions(List<String> suggestions) {
        this.suggestions = suggestions;
    }

    public void setJobRoles(List<String> jobRoles) {
        this.jobRoles = jobRoles;
    }

    public void setScoreBreakdown(ScoreBreakdown scoreBreakdown) {
        this.scoreBreakdown = scoreBreakdown;
    }
}