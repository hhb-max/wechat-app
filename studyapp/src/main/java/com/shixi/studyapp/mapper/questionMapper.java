package com.shixi.studyapp.mapper;

import com.shixi.studyapp.entity.Question;
import org.apache.ibatis.annotations.*;

import java.util.List;

@Mapper
public interface questionMapper {

    @Select("SELECT * FROM question WHERE category_id = #{categoryId}")
    List<Question> findByCategoryId(Integer categoryId);

    @Select("SELECT * FROM question WHERE knowledge_id = #{knowledgeId}")
    List<Question> findByKnowledgeId(Integer knowledgeId);

    @Select("SELECT * FROM question WHERE category_id = #{categoryId} AND knowledge_id = #{knowledgeId}")
    List<Question> findByCategoryAndKnowledge(Integer categoryId, Integer knowledgeId);

    @Select("SELECT * FROM question ORDER BY RAND() LIMIT #{count}")
    List<Question> findRandomQuestions(Integer count);

    @Select("SELECT * FROM question WHERE category_id = #{categoryId} ORDER BY RAND() LIMIT #{count}")
    List<Question> findRandomByCategory(Integer categoryId, Integer count);

    @Select("SELECT * FROM question WHERE category_id = #{categoryId} AND knowledge_id = #{knowledgeId} ORDER BY RAND() LIMIT #{count}")
    List<Question> findRandomByCategoryAndKnowledge(Integer categoryId, Integer knowledgeId, Integer count);

    @Select("SELECT * FROM question WHERE knowledge_id = #{knowledgeId} ORDER BY RAND() LIMIT #{count}")
    List<Question> findRandomByKnowledge(Integer knowledgeId, Integer count);

    @Select("SELECT * FROM question WHERE id = #{id}")
    Question findById(Integer id);

    @Insert("INSERT INTO question (category_id, knowledge_id, title, option_a, option_b, option_c, option_d, correct_answer, analysis, difficulty) " +
            "VALUES (#{categoryId}, #{knowledgeId}, #{title}, #{optionA}, #{optionB}, #{optionC}, #{optionD}, #{correctAnswer}, #{analysis}, #{difficulty})")
    @Options(useGeneratedKeys = true, keyProperty = "id")
    int insert(Question question);

    @Update("UPDATE question SET category_id = #{categoryId}, knowledge_id = #{knowledgeId}, title = #{title}, " +
            "option_a = #{optionA}, option_b = #{optionB}, option_c = #{optionC}, option_d = #{optionD}, " +
            "correct_answer = #{correctAnswer}, analysis = #{analysis}, difficulty = #{difficulty} WHERE id = #{id}")
    int update(Question question);

    @Delete("DELETE FROM question WHERE id = #{id}")
    int deleteById(Integer id);

    @Select("SELECT COUNT(*) FROM question")
    int count();

    @Select("SELECT COUNT(*) FROM question WHERE category_id = #{categoryId}")
    int countByCategory(Integer categoryId);
}