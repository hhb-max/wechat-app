package com.shixi.studyapp.entity;

import lombok.Data;

@Data
public class knowledgePoint {
    private Integer id;
    private String name;
    private Integer categoryId;
    private Integer questionCount;
}