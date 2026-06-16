package com.shixi.studyapp.controller;

import com.shixi.studyapp.entity.knowledgePoint;
import com.shixi.studyapp.mapper.knowledgePointMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/knowledge")
public class KnowledgeController {

    @Autowired
    private knowledgePointMapper knowledgePointMapper;

    @GetMapping("/category/{categoryId}")
    public Map<String, Object> getKnowledgePoints(@PathVariable Integer categoryId) {
        List<knowledgePoint> points = knowledgePointMapper.findByCategoryId(categoryId);
        return response(true, points, "success");
    }

    private Map<String, Object> response(boolean success, Object data, String message) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", success);
        result.put("data", data);
        result.put("message", message);
        return result;
    }
}
