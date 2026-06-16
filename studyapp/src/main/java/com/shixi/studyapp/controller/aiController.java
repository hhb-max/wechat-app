package com.shixi.studyapp.controller;

import com.shixi.studyapp.service.aiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class aiController {

    @Autowired
    private aiService aiService;

    @PostMapping("/chat")
    public Map<String, Object> chat(@RequestBody Map<String, String> body) {
        String prompt = body.getOrDefault("prompt", "用户提问");
        Map<String, Object> response = aiService.getResponse(prompt);

        Map<String, Object> result = new HashMap<>();
        if ("deepseek".equals(response.get("source"))) {
            result.put("success", true);
            result.put("data", response);
            result.put("message", "success");
        } else {
            result.put("success", false);
            result.put("data", response);
            result.put("message", response.getOrDefault("error", "AI 服务暂时不可用"));
        }
        return result;
    }
}
