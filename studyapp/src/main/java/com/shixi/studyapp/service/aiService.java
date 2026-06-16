package com.shixi.studyapp.service;

import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class aiService {

    private static final Logger log = LoggerFactory.getLogger(aiService.class);

    @Value("${deepseek.api.key}")
    private String apiKey;

    @Value("${deepseek.api.url}")
    private String apiUrl;

    @Value("${deepseek.api.model:deepseek-chat}")
    private String model;

    private RestTemplate restTemplate;

    @PostConstruct
    public void init() {
        if (!apiUrl.endsWith("/chat/completions")) {
            apiUrl = apiUrl.replaceAll("/+$", "") + "/chat/completions";
        }

        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(15000);
        factory.setReadTimeout(120000);
        restTemplate = new RestTemplate(factory);
    }

    public Map<String, Object> getResponse(String prompt) {
        Map<String, Object> result = new HashMap<>();

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("Authorization", "Bearer " + apiKey);

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", model);

            List<Map<String, String>> messages = new ArrayList<>();
            Map<String, String> systemMessage = new HashMap<>();
            systemMessage.put("role", "system");
            systemMessage.put("content", "你是学生刷题学习应用中的AI学习助手，擅长解答学习问题、讲解知识点、提供学习方法和考试技巧。请用简洁清晰的中文回答。");
            messages.add(systemMessage);

            Map<String, String> userMessage = new HashMap<>();
            userMessage.put("role", "user");
            userMessage.put("content", prompt);
            messages.add(userMessage);
            requestBody.put("messages", messages);

            requestBody.put("temperature", 0.7);
            requestBody.put("max_tokens", 2048);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(apiUrl, request, Map.class);

            if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
                Map responseBody = response.getBody();
                List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
                if (choices != null && !choices.isEmpty()) {
                    Map<String, Object> choice = choices.get(0);
                    Map<String, String> messageResp = (Map<String, String>) choice.get("message");
                    String reply = messageResp != null ? messageResp.get("content") : null;
                    if (reply != null && !reply.isBlank()) {
                        result.put("reply", reply);
                        result.put("source", "deepseek");
                        result.put("model", responseBody.getOrDefault("model", model));
                        result.put("timestamp", System.currentTimeMillis());
                        return result;
                    }
                }
            }
            log.warn("DeepSeek返回异常响应: status={}, body={}", response.getStatusCode(), response.getBody());
            result.put("error", "DeepSeek 返回了空回答");
        } catch (RestClientResponseException e) {
            log.error("DeepSeek API调用失败: status={}, body={}", e.getStatusCode(), e.getResponseBodyAsString());
            result.put("error", "DeepSeek API 错误: " + e.getStatusCode());
        } catch (Exception e) {
            log.error("DeepSeek API调用失败: {}", e.getMessage(), e);
            result.put("error", e.getMessage());
        }

        result.put("source", "error");
        result.put("timestamp", System.currentTimeMillis());
        return result;
    }
}
