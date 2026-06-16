package com.shixi.studyapp.controller;

import com.shixi.studyapp.entity.Question;
import com.shixi.studyapp.service.questionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
public class questionController {

    @Autowired
    private questionService questionService;

    @GetMapping("/category/{categoryId}")
    public Map<String, Object> getQuestionsByCategory(
            @PathVariable Integer categoryId, 
            @RequestParam(required = false) Integer knowledgeId) {
        
        List<Question> questions;
        if (knowledgeId != null) {
            questions = questionService.getQuestionsByCategoryAndKnowledge(categoryId, knowledgeId);
        } else {
            questions = questionService.getQuestionsByCategory(categoryId);
        }
        
        return response(true, questions, "success");
    }

    @GetMapping("/random")
    public Map<String, Object> getRandomQuestions(
            @RequestParam(defaultValue = "10") Integer count,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) Integer knowledgeId) {

        List<Question> questions;
        if (categoryId != null && knowledgeId != null) {
            questions = questionService.getRandomQuestionsByCategoryAndKnowledge(categoryId, knowledgeId, count);
        } else if (categoryId != null) {
            questions = questionService.getRandomQuestionsByCategory(categoryId, count);
        } else if (knowledgeId != null) {
            questions = questionService.getRandomQuestionsByKnowledge(knowledgeId, count);
        } else {
            questions = questionService.getRandomQuestions(count);
        }

        return response(true, questions, "success");
    }

    @GetMapping("/{id}")
    public Map<String, Object> getQuestionById(@PathVariable Integer id) {
        Question question = questionService.getQuestionById(id);
        if (question == null) {
            return response(false, null, "题目不存在");
        }
        return response(true, question, "success");
    }

    @PostMapping
    public Map<String, Object> createQuestion(@RequestBody Question question) {
        int result = questionService.saveQuestion(question);
        if (result > 0) {
            return response(true, question, "创建成功");
        }
        return response(false, null, "创建失败");
    }

    @PutMapping("/{id}")
    public Map<String, Object> updateQuestion(@PathVariable Integer id, @RequestBody Question question) {
        question.setId(id);
        int result = questionService.saveQuestion(question);
        if (result > 0) {
            return response(true, question, "更新成功");
        }
        return response(false, null, "更新失败");
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> deleteQuestion(@PathVariable Integer id) {
        int result = questionService.deleteQuestion(id);
        if (result > 0) {
            return response(true, null, "删除成功");
        }
        return response(false, null, "删除失败");
    }

    private Map<String, Object> response(boolean success, Object data, String message) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", success);
        result.put("data", data);
        result.put("message", message);
        return result;
    }
}