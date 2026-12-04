package com.aicareer.backend.model;

import java.util.List;

public class AnalysisResponse {

    private int atsScore;

    private List<String> strengths;

    private List<String> missingSkills;

    private List<String> suggestions;

    private List<String> jobRoles;

    private ScoreBreakdown scoreBreakdown;


    // ==========================================
    // DEFAULT CONSTRUCTOR
    // ==========================================

    public AnalysisResponse() {
    }


    // ==========================================
    // FULL CONSTRUCTOR
    // ==========================================

    public AnalysisResponse(
            int atsScore,
            List<String> strengths,
            List<String> missingSkills,
            List<String> suggestions,
            List<String> jobRoles,
            ScoreBreakdown scoreBreakdown) {

        this.atsScore = atsScore;
        this.strengths = strengths;
        this.missingSkills = missingSkills;
        this.suggestions = suggestions;
        this.jobRoles = jobRoles;
        this.scoreBreakdown = scoreBreakdown;
    }


    // ==========================================
    // GETTERS
    // ==========================================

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


    // ==========================================
    // SETTERS
    // ==========================================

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