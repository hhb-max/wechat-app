package com.shixi.studyapp.service;

import com.shixi.studyapp.entity.Question;
import com.shixi.studyapp.mapper.questionMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class questionService {

    @Autowired
    private questionMapper questionMapper;

    public List<Question> getQuestionsByCategory(Integer categoryId) {
        return questionMapper.findByCategoryId(categoryId);
    }

    public List<Question> getQuestionsByKnowledge(Integer knowledgeId) {
        return questionMapper.findByKnowledgeId(knowledgeId);
    }

    public List<Question> getQuestionsByCategoryAndKnowledge(Integer categoryId, Integer knowledgeId) {
        return questionMapper.findByCategoryAndKnowledge(categoryId, knowledgeId);
    }

    public List<Question> getRandomQuestions(Integer count) {
        return questionMapper.findRandomQuestions(count);
    }

    public List<Question> getRandomQuestionsByCategory(Integer categoryId, Integer count) {
        return questionMapper.findRandomByCategory(categoryId, count);
    }

    public List<Question> getRandomQuestionsByCategoryAndKnowledge(Integer categoryId, Integer knowledgeId, Integer count) {
        return questionMapper.findRandomByCategoryAndKnowledge(categoryId, knowledgeId, count);
    }

    public List<Question> getRandomQuestionsByKnowledge(Integer knowledgeId, Integer count) {
        return questionMapper.findRandomByKnowledge(knowledgeId, count);
    }

    public Question getQuestionById(Integer id) {
        return questionMapper.findById(id);
    }

    public int saveQuestion(Question question) {
        if (question.getId() == null) {
            return questionMapper.insert(question);
        } else {
            return questionMapper.update(question);
        }
    }

    public int deleteQuestion(Integer id) {
        return questionMapper.deleteById(id);
    }

    public int count() {
        return questionMapper.count();
    }

    public int countByCategory(Integer categoryId) {
        return questionMapper.countByCategory(categoryId);
    }
}