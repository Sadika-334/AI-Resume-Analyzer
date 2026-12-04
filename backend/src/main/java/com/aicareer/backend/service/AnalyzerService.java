package com.aicareer.backend.service;

import com.aicareer.backend.model.AnalysisResponse;
import com.aicareer.backend.model.ScoreBreakdown;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AnalyzerService {

    public AnalysisResponse analyzeResume(String resumeText) {

        if (resumeText == null) {
            resumeText = "";
        }

        String text = resumeText.toLowerCase();

        List<String> skillsFound = new ArrayList<>();
        List<String> missingSkills = new ArrayList<>();
        List<String> suggestions = new ArrayList<>();
        List<String> jobRoles = new ArrayList<>();


        // ==========================================
        // 1. SKILLS - 25 MARKS
        // ==========================================

        int skillsScore = 0;

        skillsScore += checkSkill(
                text, "java", 5,
                skillsFound, missingSkills
        );

        skillsScore += checkSkill(
                text, "python", 5,
                skillsFound, missingSkills
        );

        skillsScore += checkSkill(
                text, "javascript", 5,
                skillsFound, missingSkills
        );

        skillsScore += checkSkill(
                text, "html", 2,
                skillsFound, missingSkills
        );

        skillsScore += checkSkill(
                text, "css", 2,
                skillsFound, missingSkills
        );

        skillsScore += checkSkill(
                text, "sql", 3,
                skillsFound, missingSkills
        );

        skillsScore += checkSkill(
                text, "react", 3,
                skillsFound, missingSkills
        );

        if (skillsScore > 25) {
            skillsScore = 25;
        }


        // ==========================================
        // 2. EXPERIENCE - 15 MARKS
        // ==========================================

        int experienceScore = 0;

        if (text.contains("experience")) {
            experienceScore += 7;
        }

        if (text.contains("internship")) {
            experienceScore += 5;
        }

        if (text.contains("developer")
                || text.contains("worked")
                || text.contains("developed")) {

            experienceScore += 3;
        }

        if (experienceScore == 0) {

            missingSkills.add("Experience");

            suggestions.add(
                    "Add internship or practical work experience."
            );
        }

        if (experienceScore > 15) {
            experienceScore = 15;
        }


        // ==========================================
        // 3. PROJECTS - 15 MARKS
        // ==========================================

        int projectsScore = 0;

        if (text.contains("project")
                || text.contains("projects")) {

            projectsScore += 10;
        }

        if (text.contains("developed")
                || text.contains("built")
                || text.contains("designed")) {

            projectsScore += 5;
        }

        if (projectsScore == 0) {

            missingSkills.add("Projects");

            suggestions.add(
                    "Add academic or personal projects."
            );
        }

        if (projectsScore > 15) {
            projectsScore = 15;
        }


        // ==========================================
        // 4. JOB KEYWORDS - 15 MARKS
        // ==========================================

        int jobKeywordsScore = 0;

        String[] jobKeywords = {
                "web development",
                "frontend",
                "backend",
                "full stack",
                "software developer",
                "data science",
                "machine learning",
                "database"
        };

        for (String keyword : jobKeywords) {

            if (text.contains(keyword)) {
                jobKeywordsScore += 2;
            }
        }

        if (jobKeywordsScore > 15) {
            jobKeywordsScore = 15;
        }

        if (jobKeywordsScore == 0) {

            missingSkills.add("Job Keywords");

            suggestions.add(
                    "Add keywords related to your target job role."
            );
        }


        // ==========================================
        // 5. EDUCATION - 10 MARKS
        // ==========================================

        int educationScore = 0;

        if (text.contains("education")
                || text.contains("b.tech")
                || text.contains("btech")
                || text.contains("degree")) {

            educationScore += 6;
        }

        if (text.contains("college")
                || text.contains("university")) {

            educationScore += 2;
        }

        if (text.contains("cgpa")
                || text.contains("percentage")
                || text.contains("%")) {

            educationScore += 2;
        }

        if (educationScore == 0) {

            missingSkills.add("Education");

            suggestions.add(
                    "Add complete education details."
            );
        }


        // ==========================================
        // 6. CERTIFICATIONS - 5 MARKS
        // ==========================================

        int certificationScore = 0;

        if (text.contains("certification")
                || text.contains("certifications")
                || text.contains("certificate")) {

            certificationScore = 5;

        } else {

            missingSkills.add("Certifications");

            suggestions.add(
                    "Add relevant technical certifications."
            );
        }


        // ==========================================
        // 7. CONTACT INFORMATION - 5 MARKS
        // ==========================================

        int contactScore = 0;

        boolean hasEmail = text.contains("@");

        boolean hasPhone = text.matches(
                "(?s).*\\b\\d{10}\\b.*"
        );

        boolean hasLinkedIn = text.contains("linkedin");

        if (hasEmail) {
            contactScore += 2;
        }

        if (hasPhone) {
            contactScore += 1;
        }

        if (hasLinkedIn) {
            contactScore += 2;
        }

        if (contactScore < 5) {

            missingSkills.add(
                    "Complete Contact Information"
            );

            suggestions.add(
                    "Make sure email, phone and LinkedIn are included."
            );
        }


        // ==========================================
        // 8. RESUME COMPLETENESS - 10 MARKS
        // ==========================================

        int completenessScore = 0;

        if (text.contains("summary")
                || text.contains("objective")) {

            completenessScore += 2;
        }

        if (text.contains("skills")) {
            completenessScore += 2;
        }

        if (text.contains("experience")) {
            completenessScore += 2;
        }

        if (text.contains("education")) {
            completenessScore += 2;
        }

        if (text.contains("project")) {
            completenessScore += 2;
        }

        if (completenessScore < 10) {

            suggestions.add(
                    "Improve resume completeness by adding all major sections."
            );
        }


        // ==========================================
        // TOTAL ATS SCORE
        // ==========================================

        int totalScore =
                skillsScore
                + experienceScore
                + projectsScore
                + jobKeywordsScore
                + educationScore
                + certificationScore
                + contactScore
                + completenessScore;

        if (totalScore > 100) {
            totalScore = 100;
        }


        // ==========================================
        // CAREER ROLE SUGGESTIONS
        // ==========================================

        if (text.contains("html")
                || text.contains("css")
                || text.contains("javascript")) {

            jobRoles.add("Web Developer");
            jobRoles.add("Frontend Developer");
        }

        if (text.contains("java")) {

            jobRoles.add("Java Developer");
            jobRoles.add("Software Engineer");
        }

        if (text.contains("python")) {

            jobRoles.add("Python Developer");
        }

        if (text.contains("machine learning")
                || text.contains("data science")) {

            jobRoles.add("Machine Learning Engineer");
            jobRoles.add("Data Scientist");
        }

        if (jobRoles.isEmpty()) {

            jobRoles.add("Software Developer");
            jobRoles.add("Software Engineer Intern");
        }


        // ==========================================
        // REMOVE DUPLICATE JOB ROLES
        // ==========================================

        jobRoles = new ArrayList<>(
                new java.util.LinkedHashSet<>(jobRoles)
        );


        // ==========================================
        // DEFAULT SUGGESTION
        // ==========================================

        if (suggestions.isEmpty()) {

            suggestions.add(
                    "Excellent resume. Keep your resume updated."
            );
        }


        // ==========================================
        // CONSOLE OUTPUT
        // ==========================================

        System.out.println(
                "========== ATS SCORE BREAKDOWN =========="
        );

        System.out.println(
                "Skills              : "
                        + skillsScore + "/25"
        );

        System.out.println(
                "Experience          : "
                        + experienceScore + "/15"
        );

        System.out.println(
                "Projects            : "
                        + projectsScore + "/15"
        );

        System.out.println(
                "Job Keywords        : "
                        + jobKeywordsScore + "/15"
        );

        System.out.println(
                "Education           : "
                        + educationScore + "/10"
        );

        System.out.println(
                "Certifications      : "
                        + certificationScore + "/5"
        );

        System.out.println(
                "Contact Information : "
                        + contactScore + "/5"
        );

        System.out.println(
                "Resume Completeness : "
                        + completenessScore + "/10"
        );

        System.out.println("-----------------------------------------");

        System.out.println(
                "TOTAL ATS SCORE     : "
                        + totalScore + "/100"
        );

        System.out.println(
                "========================================="
        );


        // ==========================================
        // SCORE BREAKDOWN
        // ==========================================

        ScoreBreakdown scoreBreakdown =
                new ScoreBreakdown(
                        skillsScore,
                        experienceScore,
                        projectsScore,
                        jobKeywordsScore,
                        educationScore,
                        certificationScore,
                        contactScore,
                        completenessScore
                );


        // ==========================================
        // RETURN RESULT
        // ==========================================

        return new AnalysisResponse(
                totalScore,
                skillsFound,
                missingSkills,
                suggestions,
                jobRoles,
                scoreBreakdown
        );
    }


    // ==========================================
    // CHECK SKILL
    // ==========================================

    private int checkSkill(
            String text,
            String skill,
            int marks,
            List<String> found,
            List<String> missing) {

        if (text.contains(skill)) {

            found.add(skill);

            return marks;

        } else {

            missing.add(skill);

            return 0;
        }
    }
}