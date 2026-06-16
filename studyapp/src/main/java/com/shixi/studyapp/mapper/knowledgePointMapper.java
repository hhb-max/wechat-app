package com.shixi.studyapp.mapper;

import com.shixi.studyapp.entity.knowledgePoint;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface knowledgePointMapper {

    @Select("SELECT id, name, category_id AS categoryId, question_count AS questionCount FROM knowledge_point WHERE category_id = #{categoryId} ORDER BY id")
    List<knowledgePoint> findByCategoryId(Integer categoryId);

    @Select("SELECT id, name, category_id AS categoryId, question_count AS questionCount FROM knowledge_point WHERE id = #{id}")
    knowledgePoint findById(Integer id);
}
