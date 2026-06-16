package com.shixi.studyapp.entity;

import lombok.Data;

@Data
public class Question {
    private Integer id;
    private Integer categoryId;
    private Integer knowledgeId;
    private String title;
    private String optionA;
    private String optionB;
    private String optionC;
    private String optionD;
    private String correctAnswer;
    private String analysis;
    private String difficulty;
}