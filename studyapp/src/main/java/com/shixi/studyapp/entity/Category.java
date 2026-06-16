package com.shixi.studyapp.entity;

import lombok.Data;

@Data
public class Category {
    private Integer id;
    private String name;
    private String icon;
    private Integer questionCount;
    private String description;
    private String createdAt;
}