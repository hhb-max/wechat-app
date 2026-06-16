package com.shixi.studyapp.mapper;

import com.shixi.studyapp.entity.Category;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface categoryMapper {

    @Select("SELECT id, name, icon, question_count AS questionCount, description FROM category ORDER BY id")
    List<Category> findAll();

    @Select("SELECT id, name, icon, question_count AS questionCount, description FROM category WHERE id = #{id}")
    Category findById(Integer id);
}
