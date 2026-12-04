package com.aicareer.backend.controller;

import com.aicareer.backend.service.GeminiService;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    @Autowired
    private GeminiService geminiService;

    @PostMapping("/upload")
    public ResponseEntity<?> uploadResume(
            @RequestParam("file") MultipartFile file) {

        try {

            // ============================================
            // CHECK FILE
            // ============================================

            if (file == null || file.isEmpty()) {

                return ResponseEntity
                        .badRequest()
                        .body(
                                Map.of(
                                        "success",
                                        false,
                                        "message",
                                        "Please select a PDF file."
                                )
                        );
            }

            System.out.println();
            System.out.println(
                    "======================================"
            );

            System.out.println(
                    "UPLOADING: "
                            + file.getOriginalFilename()
            );

            System.out.println(
                    "======================================"
            );

            // ============================================
            // READ PDF
            // ============================================

            PDDocument document =
                    Loader.loadPDF(
                            file.getBytes()
                    );

            PDFTextStripper stripper =
                    new PDFTextStripper();

            String resumeText =
                    stripper.getText(document);

            document.close();

            // ============================================
            // CHECK PDF TEXT
            // ============================================

            if (resumeText == null ||
                    resumeText.trim().isEmpty()) {

                return ResponseEntity
                        .badRequest()
                        .body(
                                Map.of(
                                        "success",
                                        false,
                                        "message",
                                        "Could not extract text from this PDF."
                                )
                        );
            }

            System.out.println();
            System.out.println(
                    "PDF TEXT EXTRACTED"
            );

            System.out.println(
                    resumeText.substring(
                            0,
                            Math.min(
                                    resumeText.length(),
                                    500
                            )
                    )
            );

            // ============================================
            // GEMINI
            // ============================================

            String analysis =
                    geminiService.analyzeResume(
                            resumeText
                    );

            System.out.println();
            System.out.println(
                    "========== FINAL ANALYSIS =========="
            );

            System.out.println(
                    analysis
            );

            System.out.println(
                    "===================================="
            );

            // ============================================
            // RESPONSE
            // ============================================

            Map<String, Object> response =
                    new HashMap<>();

            response.put(
                    "success",
                    true
            );

            response.put(
                    "message",
                    "Resume analyzed successfully"
            );

            response.put(
                    "fileName",
                    file.getOriginalFilename()
            );

            response.put(
                    "analysis",
                    analysis
            );

            response.put(
                    "resumeText",
                    resumeText
            );

            return ResponseEntity.ok(
                    response
            );

        }

        catch (Exception e) {

            e.printStackTrace();

            Map<String, Object> error =
                    new HashMap<>();

            error.put(
                    "success",
                    false
            );

            error.put(
                    "message",
                    e.getMessage()
            );

            return ResponseEntity
                    .status(500)
                    .body(error);
        }
    }
}