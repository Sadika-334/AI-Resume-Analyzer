package com.aicareer.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.HashMap;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    // =========================================================
    // GEMINI CONFIGURATION
    // =========================================================

    private static final String MODEL = "gemini-3.6-flash";
   

    private static final String URL =
            "https://generativelanguage.googleapis.com/v1beta/models/"
                    + MODEL
                    + ":generateContent";

    // Maximum number of retries AFTER the first request.
    // Total possible attempts = 4
    private static final int MAX_RETRIES = 3;

    // First retry waits 2 seconds.
    // Then 4 seconds.
    // Then 8 seconds.
    private static final long INITIAL_DELAY_MS = 2000;

    // =========================================================
    // MAIN ANALYSIS METHOD
    // =========================================================

    public String analyzeResume(String resumeText) {

        System.out.println();
        System.out.println("======================================");
        System.out.println("GEMINI REQUEST");
        System.out.println("MODEL: " + MODEL);
        System.out.println("URL: " + URL);
        System.out.println(
                "API KEY PRESENT: "
                        + (apiKey != null && !apiKey.isBlank())
        );
        System.out.println("======================================");

        if (apiKey == null || apiKey.isBlank()) {

            return errorJson(
                    "Gemini API key is missing. "
                            + "Please check gemini.api.key in application.properties."
            );
        }

        if (resumeText == null || resumeText.isBlank()) {

            return errorJson(
                    "Resume text is empty. "
                            + "Please upload a valid PDF resume."
            );
        }

        // =====================================================
        // PROMPT
        // =====================================================

        String prompt =
                "You are an expert ATS resume analyzer.\n\n"

                        + "Analyze the following resume carefully.\n\n"

                        + "Give the result ONLY as valid JSON.\n\n"

                        + "The JSON must have exactly these fields:\n"

                        + "{\n"
                        + "  \"success\": true,\n"
                        + "  \"atsScore\": 0,\n"
                        + "  \"candidateName\": \"\",\n"
                        + "  \"summary\": \"\",\n"
                        + "  \"skills\": [],\n"
                        + "  \"strengths\": [],\n"
                        + "  \"weaknesses\": [],\n"
                        + "  \"missingSkills\": [],\n"
                        + "  \"experience\": \"\",\n"
                        + "  \"education\": \"\",\n"
                        + "  \"projects\": [],\n"
                        + "  \"recommendations\": [],\n"
                        + "  \"atsKeywords\": []\n"
                        + "}\n\n"

                        + "ATS score must be between 0 and 100.\n"

                        + "Analyze only information supported by the resume.\n"

                        + "Do not invent experience, education, skills, "
                        + "projects, or achievements.\n"

                        + "Do not add markdown.\n"

                        + "Do not add ```json.\n"

                        + "Return only JSON.\n\n"

                        + "RESUME:\n"
                        + resumeText;

        // =====================================================
        // REQUEST BODY
        // =====================================================

        Map<String, Object> textPart =
                new HashMap<>();

        textPart.put(
                "text",
                prompt
        );

        Map<String, Object> content =
                new HashMap<>();

        content.put(
                "parts",
                new Object[]{
                        textPart
                }
        );

        Map<String, Object> requestBody = new HashMap<>();

           requestBody.put(
                "contents",
                new Object[]{
                         content
                }
           );

        Map<String, Object> generationConfig = new HashMap<>();

                generationConfig.put(
                         "responseMimeType",
                         "application/json"
                );

                requestBody.put(
                         "generationConfig",
                          generationConfig
                );

        // =====================================================
        // HEADERS
        // =====================================================

        HttpHeaders headers =
                new HttpHeaders();

        headers.setContentType(
                MediaType.APPLICATION_JSON
        );

        headers.set(
                "x-goog-api-key",
                apiKey
        );

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(
                        requestBody,
                        headers
                );

        // =====================================================
        // RETRY LOOP
        // =====================================================

        int attempt = 0;

        while (attempt <= MAX_RETRIES) {

            attempt++;

            System.out.println();
            System.out.println(
                    "Gemini attempt "
                            + attempt
                            + " of "
                            + (MAX_RETRIES + 1)
            );

            try {

                ResponseEntity<String> response =
                        restTemplate.exchange(
                                URL,
                                HttpMethod.POST,
                                request,
                                String.class
                        );

                // =================================================
                // SUCCESS
                // =================================================

                System.out.println();
                System.out.println(
                        "========== GEMINI SUCCESS =========="
                );

                System.out.println(
                        "HTTP STATUS: "
                                + response.getStatusCode()
                );

                System.out.println(
                        "===================================="
                );

                return extractText(
                        response.getBody()
                );

            }

            // =====================================================
            // 429 TOO MANY REQUESTS
            // =====================================================

            catch (
                    HttpClientErrorException.TooManyRequests e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 429 =========="
                );

                System.out.println(
                        "Too many requests / rate limit reached."
                );

                System.out.println(
                        "================================"
                );

                if (attempt <= MAX_RETRIES) {

                    long delay =
                            calculateDelay(attempt);

                    System.out.println(
                            "Retrying in "
                                    + (delay / 1000)
                                    + " seconds..."
                    );

                    sleepBeforeRetry(delay);

                } else {

                    return errorJson(
                            "Gemini is temporarily rate-limited. "
                                    + "Too many requests were sent. "
                                    + "Please wait a moment and try again."
                    );
                }
            }

            // =====================================================
            // 400 BAD REQUEST
            // =====================================================

            catch (
                    HttpClientErrorException.BadRequest e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 400 =========="
                );

                System.out.println(
                        e.getResponseBodyAsString()
                );

                System.out.println(
                        "================================"
                );

                // 400 is normally a request problem.
                // Retrying will not fix it.

                return errorJson(
                   "Gemini HTTP 400: "
                   + e.getResponseBodyAsString()
                );
            }

            // =====================================================
            // 401 UNAUTHORIZED
            // =====================================================

            catch (
                    HttpClientErrorException.Unauthorized e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 401 =========="
                );

                System.out.println(
                        "Invalid or unauthorized Gemini API key."
                );

                System.out.println(
                        "================================"
                );

                return errorJson(
                        "Gemini API key is invalid or unauthorized. "
                                + "Please check gemini.api.key."
                );
            }

            // =====================================================
            // 403 FORBIDDEN
            // =====================================================

            catch (
                    HttpClientErrorException.Forbidden e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 403 =========="
                );

                System.out.println(
                        "Gemini API access is forbidden."
                );

                System.out.println(
                        "================================"
                );

                return errorJson(
                        "Gemini API access is forbidden. "
                                + "Please check your API key and API access."
                );
            }

            // =====================================================
            // 404 NOT FOUND
            // =====================================================

            catch (
                    HttpClientErrorException.NotFound e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 404 =========="
                );

                System.out.println(
                        "Gemini model was not found: "
                                + MODEL
                );

                System.out.println(
                        e.getResponseBodyAsString()
                );

                System.out.println(
                        "================================"
                );

                return errorJson(
                        "Gemini model was not found: "
                                + MODEL
                );
            }

            // =====================================================
            // 500 INTERNAL SERVER ERROR
            // =====================================================

            catch (
                    HttpServerErrorException.InternalServerError e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 500 =========="
                );

                System.out.println(
                        "Gemini server returned HTTP 500."
                );

                System.out.println(
                        "================================"
                );

                if (attempt <= MAX_RETRIES) {

                    long delay =
                            calculateDelay(attempt);

                    System.out.println(
                            "Temporary Gemini server error."
                    );

                    System.out.println(
                            "Retrying in "
                                    + (delay / 1000)
                                    + " seconds..."
                    );

                    sleepBeforeRetry(delay);

                } else {

                    return errorJson(
                            "Gemini service is temporarily unavailable "
                                    + "after multiple attempts. "
                                    + "Please try again later."
                    );
                }
            }

            // =====================================================
            // 503 SERVICE UNAVAILABLE
            // =====================================================

            catch (
                    HttpServerErrorException.ServiceUnavailable e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI 503 =========="
                );

                System.out.println(
                        "Gemini service is temporarily unavailable."
                );

                System.out.println(
                        "This can happen when the model is experiencing "
                                + "high demand."
                );

                System.out.println(
                        "================================"
                );

                if (attempt <= MAX_RETRIES) {

                    long delay =
                            calculateDelay(attempt);

                    System.out.println(
                            "Retrying in "
                                    + (delay / 1000)
                                    + " seconds..."
                    );

                    sleepBeforeRetry(delay);

                } else {

                    return errorJson(
                            "Gemini is temporarily experiencing high demand. "
                                    + "The service could not complete the request "
                                    + "after several attempts. "
                                    + "Please wait a moment and try again."
                    );
                }
            }

            // =====================================================
            // OTHER 5xx SERVER ERRORS
            // =====================================================

            catch (
                    HttpServerErrorException e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI SERVER ERROR =========="
                );

                System.out.println(
                        "HTTP STATUS: "
                                + e.getStatusCode()
                );

                System.out.println(
                        "=========================================="
                );

                if (attempt <= MAX_RETRIES) {

                    long delay =
                            calculateDelay(attempt);

                    System.out.println(
                            "Retrying in "
                                    + (delay / 1000)
                                    + " seconds..."
                    );

                    sleepBeforeRetry(delay);

                } else {

                    return errorJson(
                            "Gemini server is temporarily unavailable. "
                                    + "Please try again later."
                    );
                }
            }

            // =====================================================
            // NETWORK / CONNECTION ERROR
            // =====================================================

            catch (
                    ResourceAccessException e
            ) {

                System.out.println();
                System.out.println(
                        "========== GEMINI NETWORK ERROR =========="
                );

                System.out.println(
                        "Could not connect to Gemini."
                );

                System.out.println(
                        "Message: "
                                + e.getMessage()
                );

                System.out.println(
                        "=========================================="
                );

                if (attempt <= MAX_RETRIES) {

                    long delay =
                            calculateDelay(attempt);

                    System.out.println(
                            "Network error."
                    );

                    System.out.println(
                            "Retrying in "
                                    + (delay / 1000)
                                    + " seconds..."
                    );

                    sleepBeforeRetry(delay);

                } else {

                    return errorJson(
                            "Cannot connect to Gemini API after "
                                    + "multiple attempts. "
                                    + "Please check your internet connection "
                                    + "and try again."
                    );
                }
            }

            // =====================================================
            // OTHER UNEXPECTED ERROR
            // =====================================================

            catch (Exception e) {

                System.out.println();
                System.out.println(
                        "========== GEMINI ERROR =========="
                );

                e.printStackTrace();

                System.out.println(
                        "=================================="
                );

                return errorJson(
                        "Gemini request failed: "
                                + safeMessage(e)
                );
            }
        }

        // This should normally never be reached.

        return errorJson(
                "Gemini analysis could not be completed."
        );
    }

    // =========================================================
    // EXPONENTIAL BACKOFF
    // =========================================================

    private long calculateDelay(int attempt) {

        /*
         * attempt 1 -> 2 seconds
         * attempt 2 -> 4 seconds
         * attempt 3 -> 8 seconds
         */

        return INITIAL_DELAY_MS
                * (long) Math.pow(
                        2,
                        attempt - 1
                );
    }

    // =========================================================
    // WAIT BEFORE RETRY
    // =========================================================

    private void sleepBeforeRetry(
            long delay
    ) {

        try {

            Thread.sleep(delay);

        } catch (
                InterruptedException e
        ) {

            Thread.currentThread().interrupt();

            System.out.println(
                    "Retry interrupted."
            );
        }
    }

    // =========================================================
    // EXTRACT GEMINI TEXT
    // =========================================================

    private String extractText(
            String json
    ) {

        try {

            if (
                    json == null
                            || json.isBlank()
            ) {

                return errorJson(
                        "Gemini returned an empty response."
                );
            }

            int textIndex =
                    json.indexOf("\"text\"");

            if (textIndex == -1) {

                System.out.println(
                        "Gemini response did not contain text."
                );

                return json;
            }

            int colonIndex =
                    json.indexOf(
                            ":",
                            textIndex
                    );

            int firstQuote =
                    json.indexOf(
                            "\"",
                            colonIndex + 1
                    );

            if (firstQuote == -1) {

                return json;
            }

            int endQuote =
                    firstQuote + 1;

            while (
                    endQuote < json.length()
            ) {

                if (
                        json.charAt(endQuote) == '"'
                                &&
                        json.charAt(
                                endQuote - 1
                        ) != '\\'
                ) {

                    break;
                }

                endQuote++;
            }

            if (
                    endQuote >= json.length()
            ) {

                return json;
            }

            String text =
                    json.substring(
                            firstQuote + 1,
                            endQuote
                    );

            // Convert escaped characters.

            text = text.replace(
                    "\\n",
                    "\n"
            );

            text = text.replace(
                    "\\r",
                    "\r"
            );

            text = text.replace(
                    "\\t",
                    "\t"
            );

            text = text.replace(
                    "\\\"",
                    "\""
            );

            text = text.replace(
                    "\\\\",
                    "\\"
            );

            return text.trim();

        } catch (Exception e) {

            System.out.println(
                    "Could not extract Gemini response."
            );

            return json;
        }
    }

    // =========================================================
    // ERROR JSON
    // =========================================================

    private String errorJson(
            String message
    ) {

        if (message == null) {

            message =
                    "Unknown Gemini error.";
        }

        return "{\n"
                + "  \"success\": false,\n"
                + "  \"message\": \""
                + message
                    .replace(
                            "\\",
                            "\\\\"
                    )
                    .replace(
                            "\"",
                            "\\\""
                    )
                    .replace(
                            "\n",
                            " "
                    )
                    .replace(
                            "\r",
                            " "
                    )
                + "\"\n"
                + "}";
    }

    // =========================================================
    // SAFE EXCEPTION MESSAGE
    // =========================================================

    private String safeMessage(
            Exception e
    ) {

        if (
                e == null
                        || e.getMessage() == null
        ) {

            return "Unknown error.";
        }

        return e.getMessage()
                .replace(
                        "\n",
                        " "
                )
                .replace(
                        "\r",
                        " "
                );
    }
}