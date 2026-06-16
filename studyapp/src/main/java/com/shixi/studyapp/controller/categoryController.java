package com.shixi.studyapp.controller;

import com.shixi.studyapp.entity.Category;
import com.shixi.studyapp.mapper.categoryMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categories")
public class categoryController {

    @Autowired
    private categoryMapper categoryMapper;

    @GetMapping
    public Map<String, Object> getCategories() {
        List<Category> categories = categoryMapper.findAll();
        return response(true, categories, "success");
    }

    private Map<String, Object> response(boolean success, Object data, String message) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", success);
        result.put("data", data);
        result.put("message", message);
        return result;
    }
}
