package com.aicareer.backend.model;

public class ScoreBreakdown {

    private int skills;
    private int experience;
    private int projects;
    private int jobKeywords;
    private int education;
    private int certifications;
    private int contactInformation;
    private int resumeCompleteness;

    public ScoreBreakdown() {
    }

    public ScoreBreakdown(
            int skills,
            int experience,
            int projects,
            int jobKeywords,
            int education,
            int certifications,
            int contactInformation,
            int resumeCompleteness) {

        this.skills = skills;
        this.experience = experience;
        this.projects = projects;
        this.jobKeywords = jobKeywords;
        this.education = education;
        this.certifications = certifications;
        this.contactInformation = contactInformation;
        this.resumeCompleteness = resumeCompleteness;
    }

    public int getSkills() {
        return skills;
    }

    public int getExperience() {
        return experience;
    }

    public int getProjects() {
        return projects;
    }

    public int getJobKeywords() {
        return jobKeywords;
    }

    public int getEducation() {
        return education;
    }

    public int getCertifications() {
        return certifications;
    }

    public int getContactInformation() {
        return contactInformation;
    }

    public int getResumeCompleteness() {
        return resumeCompleteness;
    }

    public void setSkills(int skills) {
        this.skills = skills;
    }

    public void setExperience(int experience) {
        this.experience = experience;
    }

    public void setProjects(int projects) {
        this.projects = projects;
    }

    public void setJobKeywords(int jobKeywords) {
        this.jobKeywords = jobKeywords;
    }

    public void setEducation(int education) {
        this.education = education;
    }

    public void setCertifications(int certifications) {
        this.certifications = certifications;
    }

    public void setContactInformation(int contactInformation) {
        this.contactInformation = contactInformation;
    }

    public void setResumeCompleteness(int resumeCompleteness) {
        this.resumeCompleteness = resumeCompleteness;
    }
}