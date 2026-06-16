-- ============================================================
-- 刷题学习 App 数据库初始化脚本
-- 使用方法: mysql -u root -p < init-database.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS `studyapp` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `studyapp`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `answer_record`;
DROP TABLE IF EXISTS `wrong_question`;
DROP TABLE IF EXISTS `question`;
DROP TABLE IF EXISTS `knowledge_point`;
DROP TABLE IF EXISTS `category`;
DROP TABLE IF EXISTS `user`;

-- 分类表
CREATE TABLE `category` (
    `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '分类ID',
    `name` VARCHAR(100) NOT NULL COMMENT '分类名称',
    `icon` VARCHAR(50) COMMENT '图标',
    `question_count` INT DEFAULT 0 COMMENT '题目数量',
    `description` VARCHAR(500) COMMENT '描述',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='分类表';

-- 知识点表
CREATE TABLE `knowledge_point` (
    `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '知识点ID',
    `name` VARCHAR(100) NOT NULL COMMENT '知识点名称',
    `category_id` BIGINT NOT NULL COMMENT '所属分类ID',
    `question_count` INT DEFAULT 0 COMMENT '题目数量',
    INDEX `idx_kp_category` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='知识点表';

-- 题目表
CREATE TABLE `question` (
    `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '题目ID',
    `category_id` BIGINT DEFAULT NULL COMMENT '分类ID',
    `knowledge_id` BIGINT DEFAULT NULL COMMENT '知识点ID',
    `title` VARCHAR(500) NOT NULL COMMENT '题目内容',
    `option_a` VARCHAR(255) NOT NULL COMMENT '选项A',
    `option_b` VARCHAR(255) NOT NULL COMMENT '选项B',
    `option_c` VARCHAR(255) NOT NULL COMMENT '选项C',
    `option_d` VARCHAR(255) NOT NULL COMMENT '选项D',
    `correct_answer` VARCHAR(10) NOT NULL COMMENT '正确答案',
    `analysis` TEXT COMMENT '答案解析',
    `difficulty` VARCHAR(20) DEFAULT 'medium' COMMENT '难度等级',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX `idx_category` (`category_id`),
    INDEX `idx_knowledge` (`knowledge_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='题目表';

-- 用户表
CREATE TABLE `user` (
    `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID',
    `nick_name` VARCHAR(100) NOT NULL COMMENT '昵称',
    `avatar_url` VARCHAR(500) COMMENT '头像URL',
    `phone` VARCHAR(20) COMMENT '手机号',
    `email` VARCHAR(100) COMMENT '邮箱',
    `level` INT DEFAULT 1 COMMENT '等级',
    `exp` INT DEFAULT 0 COMMENT '经验值',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    UNIQUE KEY `uk_phone` (`phone`),
    UNIQUE KEY `uk_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 错题表
CREATE TABLE `wrong_question` (
    `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '错题ID',
    `question_id` BIGINT NOT NULL COMMENT '题目ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `user_answer` VARCHAR(10) COMMENT '用户答案',
    `added_time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '添加时间',
    `reviewed` INT DEFAULT 0 COMMENT '是否已复习',
    INDEX `idx_wq_user` (`user_id`),
    INDEX `idx_wq_question` (`question_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='错题表';

-- 答题记录表
CREATE TABLE `answer_record` (
    `id` BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '答题记录ID',
    `question_id` BIGINT NOT NULL COMMENT '题目ID',
    `user_id` BIGINT NOT NULL COMMENT '用户ID',
    `category_id` BIGINT COMMENT '分类ID',
    `user_answer` VARCHAR(10) COMMENT '用户答案',
    `correct_answer` VARCHAR(10) COMMENT '正确答案',
    `is_correct` INT DEFAULT 0 COMMENT '是否正确',
    `time` TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '答题时间',
    INDEX `idx_ar_user` (`user_id`),
    INDEX `idx_ar_category` (`category_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='答题记录表';

-- 默认用户
INSERT INTO `user` (`id`, `nick_name`, `avatar_url`, `level`, `exp`) VALUES
(1, '默认学生', '', 1, 0);

-- 分类数据
INSERT INTO `category` (`id`, `name`, `icon`, `question_count`, `description`) VALUES
(1, '数学', '📐', 15, '代数、几何、概率统计'),
(2, '英语', '🔤', 10, '词汇、语法、阅读理解'),
(3, '物理', '⚛️', 8, '力学、电学、光学'),
(4, '化学', '🧪', 8, '无机、有机、化学反应'),
(5, '生物', '🧬', 6, '细胞、遗传、生态'),
(6, '历史', '📜', 6, '中国史、世界史'),
(7, '地理', '🌍', 6, '自然地理、人文地理'),
(8, '政治', '📚', 6, '哲学、政治学、经济学');

-- 知识点数据
INSERT INTO `knowledge_point` (`id`, `name`, `category_id`, `question_count`) VALUES
(1, '函数', 1, 5), (2, '三角函数', 1, 3), (3, '数列', 1, 3), (4, '概率统计', 1, 2), (5, '立体几何', 1, 1), (6, '解析几何', 1, 1),
(7, '词汇辨析', 2, 3), (8, '语法填空', 2, 3), (9, '阅读理解', 2, 2), (10, '完形填空', 2, 1), (11, '翻译写作', 2, 1),
(12, '力学', 3, 4), (13, '电磁学', 3, 2), (14, '热学', 3, 1), (15, '光学', 3, 1),
(16, '无机化学', 4, 3), (17, '有机化学', 4, 2), (18, '化学反应原理', 4, 2), (19, '化学实验', 4, 1),
(20, '细胞生物学', 5, 3), (21, '遗传学', 5, 2), (22, '生态学', 5, 1),
(23, '中国古代史', 6, 3), (24, '中国近现代史', 6, 2), (25, '世界史', 6, 1),
(26, '自然地理', 7, 3), (27, '人文地理', 7, 2), (28, '区域地理', 7, 1),
(29, '哲学基础', 8, 2), (30, '政治常识', 8, 2), (31, '经济常识', 8, 2);

-- 数学题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(1, 1, '已知函数 f(x) = x² - 2x + 1，则 f(2) 的值为？', '0', '1', '2', '3', 'B', '将 x = 2 代入：f(2) = 4 - 4 + 1 = 1', 'easy'),
(1, 1, '下列选项中，属于奇函数的是？', 'f(x) = x²', 'f(x) = x³', 'f(x) = x + 1', 'f(x) = |x|', 'B', '奇函数满足 f(-x) = -f(x)，x³ 满足此条件', 'medium'),
(1, 1, '函数 y = 2x + 3 的图像经过点 (0, ?)', '0', '1', '3', '5', 'C', 'x=0 时 y=3，即 y 截距为 3', 'easy'),
(1, 1, '若 f(x) = 3x - 1，则 f(3) = ?', '6', '8', '9', '10', 'B', 'f(3) = 3×3 - 1 = 8', 'easy'),
(1, 1, '二次函数 y = x² 的最小值为？', '-1', '0', '1', '2', 'B', 'x² ≥ 0，最小值为 0', 'easy'),
(1, 2, 'sin(90°) 的值为？', '0', '0.5', '1', '√2/2', 'C', 'sin(90°) = 1', 'easy'),
(1, 2, 'cos(0°) 的值为？', '0', '0.5', '1', '-1', 'C', 'cos(0°) = 1', 'easy'),
(1, 2, 'tan(45°) 的值为？', '0', '1', '√2', '√3', 'B', 'tan(45°) = 1', 'easy'),
(1, 3, '等差数列 2, 5, 8, 11,... 的第 10 项是？', '26', '29', '32', '35', 'B', '公差 d=3，第10项 = 2+9×3 = 29', 'easy'),
(1, 3, '等比数列 3, 6, 12, 24,... 的公比是？', '2', '3', '4', '6', 'A', '6/3 = 2，公比为 2', 'easy'),
(1, 3, '数列 1, 4, 9, 16,... 的通项公式是？', 'n', 'n²', '2n', 'n+1', 'B', '各项为 1², 2², 3², 4²，通项为 n²', 'medium'),
(1, 4, '若 log₂(x) = 3，则 x 的值为？', '6', '8', '9', '12', 'B', '2³ = 8', 'easy'),
(1, 4, '掷一枚均匀硬币，正面朝上的概率是？', '0.25', '0.5', '0.75', '1', 'B', '均匀硬币正反面概率各 0.5', 'easy'),
(1, 5, '圆 x² + y² = 4 的半径是？', '1', '2', '4', '16', 'B', 'r² = 4，r = 2', 'easy'),
(1, 6, '直线 y = 2x + 1 的斜率是？', '1', '2', '3', '0.5', 'B', '一次函数斜率为 2', 'easy');

-- 英语题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(2, 7, 'The word "accomplish" means:', 'to start', 'to complete', 'to begin', 'to stop', 'B', 'accomplish 意为完成、实现', 'easy'),
(2, 7, '"Significant" is closest in meaning to:', 'small', 'important', 'simple', 'silent', 'B', 'significant 意为重要的', 'medium'),
(2, 7, 'Choose the synonym of "rapid":', 'slow', 'quick', 'calm', 'heavy', 'B', 'rapid 与 quick 同义，意为快速的', 'easy'),
(2, 8, 'I ___ to school every day.', 'go', 'goes', 'going', 'went', 'A', '一般现在时，主语 I 用 go', 'easy'),
(2, 8, 'She ___ a book now.', 'reads', 'is reading', 'read', 'reading', 'B', 'now 表示现在进行时', 'easy'),
(2, 8, 'They ___ finished the homework.', 'has', 'have', 'had', 'having', 'B', '现在完成时，主语 They 用 have', 'medium'),
(2, 9, 'What is the main idea of a passage?', 'a detail', 'the central theme', 'a quote', 'a title', 'B', 'main idea 指文章中心思想', 'easy'),
(2, 9, 'Reading comprehension tests your ability to:', 'write essays', 'understand text', 'speak fluently', 'spell words', 'B', '阅读理解考查理解文本的能力', 'easy'),
(2, 10, 'In cloze tests, you need to choose the best ___ for each blank.', 'title', 'word', 'picture', 'author', 'B', '完形填空需选择最合适的词', 'easy'),
(2, 11, 'Translation requires converting text from one ___ to another.', 'color', 'language', 'shape', 'number', 'B', '翻译是将一种语言转换为另一种语言', 'easy');

-- 物理题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(3, 12, '汽车从静止以 2 m/s² 加速，5 秒后速度为？', '5 m/s', '10 m/s', '15 m/s', '20 m/s', 'B', 'v = at = 2×5 = 10 m/s', 'easy'),
(3, 12, '牛顿第一定律又称？', '万有引力定律', '惯性定律', '加速度定律', '能量守恒', 'B', '牛顿第一定律即惯性定律', 'easy'),
(3, 12, '质量为 2kg 的物体，受 10N 力，加速度为？', '2 m/s²', '5 m/s²', '10 m/s²', '20 m/s²', 'B', 'a = F/m = 10/2 = 5 m/s²', 'medium'),
(3, 12, '自由落体加速度约为？', '9.8 m/s²', '10 N', '1 m/s', '98 m/s²', 'A', '重力加速度 g ≈ 9.8 m/s²', 'easy'),
(3, 13, '下列属于导体的是？', '木材', '塑料', '铜', '玻璃', 'C', '铜是良好导体', 'easy'),
(3, 13, '电流单位是？', '伏特', '安培', '欧姆', '瓦特', 'B', '电流单位为安培(A)', 'easy'),
(3, 14, '水在标准大气压下沸点是？', '0°C', '50°C', '100°C', '200°C', 'C', '标准大气压下水的沸点为 100°C', 'easy'),
(3, 15, '光在真空中的速度约为？', '3×10⁸ m/s', '340 m/s', '3×10⁵ m/s', '1×10⁸ m/s', 'A', '真空中光速约 3×10⁸ m/s', 'easy');

-- 化学题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(4, 16, '水的化学式是？', 'CO₂', 'H₂O', 'NaCl', 'O₂', 'B', '水由两个氢原子和一个氧原子组成', 'easy'),
(4, 16, '空气中含量最多的气体是？', '氧气', '氮气', '二氧化碳', '氢气', 'B', '氮气约占空气 78%', 'easy'),
(4, 16, '食盐的主要成分是？', 'NaCl', 'H₂O', 'CaCO₃', 'NaOH', 'A', '食盐即氯化钠 NaCl', 'easy'),
(4, 17, '甲烷的化学式是？', 'CH₄', 'C₂H₆', 'CO₂', 'C₆H₁₂O₆', 'A', '甲烷是最简单的有机物 CH₄', 'easy'),
(4, 17, '乙醇俗称？', '醋酸', '酒精', '甘油', '甲醛', 'B', '乙醇俗称酒精', 'easy'),
(4, 18, '化学反应中守恒的是？', '体积', '质量', '颜色', '状态', 'B', '质量守恒定律', 'easy'),
(4, 18, '酸碱中和生成？', '盐和水', '气体', '沉淀', '单质', 'A', '酸+碱→盐+水', 'easy'),
(4, 19, '实验室制取氧气常用？', '加热高锰酸钾', '电解水', '燃烧氢气', '加热食盐', 'A', '加热 KMnO₄ 可制取 O₂', 'medium');

-- 生物题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(5, 20, '生命活动的基本单位是？', '组织', '器官', '细胞', '系统', 'C', '细胞是生命活动的基本单位', 'easy'),
(5, 20, '植物细胞特有的结构是？', '细胞膜', '细胞壁', '细胞核', '线粒体', 'B', '细胞壁为植物细胞特有', 'easy'),
(5, 20, '控制细胞遗传的是？', '细胞质', '细胞核', '细胞膜', '液泡', 'B', '细胞核含遗传物质', 'easy'),
(5, 21, 'DNA 的全称是？', '核糖核酸', '脱氧核糖核酸', '氨基酸', '蛋白质', 'B', 'DNA = Deoxyribonucleic Acid', 'easy'),
(5, 21, '孟德尔被称为？', '进化论之父', '遗传学之父', '细胞学之父', '生态学之父', 'B', '孟德尔是遗传学之父', 'medium'),
(5, 22, '生态系统中的生产者主要是？', '动物', '植物', '细菌', '真菌', 'B', '绿色植物通过光合作用制造有机物', 'easy');

-- 历史题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(6, 23, '秦始皇统一六国是在？', '公元前221年', '公元前206年', '公元221年', '公元206年', 'A', '公元前221年秦统一六国', 'medium'),
(6, 23, '丝绸之路的起点是？', '洛阳', '长安', '北京', '南京', 'B', '丝绸之路以长安为起点', 'easy'),
(6, 23, '四大发明不包括？', '造纸术', '指南针', '火药', '地动仪', 'D', '四大发明：造纸术、印刷术、火药、指南针', 'medium'),
(6, 24, '辛亥革命发生在？', '1900年', '1911年', '1919年', '1949年', 'B', '1911年辛亥革命', 'easy'),
(6, 24, '新中国成立于？', '1911年', '1921年', '1945年', '1949年', 'D', '1949年10月1日新中国成立', 'easy'),
(6, 25, '第一次世界大战结束于？', '1914年', '1918年', '1939年', '1945年', 'B', '一战1914-1918', 'medium');

-- 地理题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(7, 26, '地球上最大的大洋是？', '大西洋', '印度洋', '北冰洋', '太平洋', 'D', '太平洋是最大最深的大洋', 'easy'),
(7, 26, '赤道属于哪条纬线？', '0°', '23.5°N', '66.5°N', '90°N', 'A', '赤道纬度为 0°', 'easy'),
(7, 26, '地球自转一周约需？', '12小时', '24小时', '365天', '30天', 'B', '地球自转周期约24小时', 'easy'),
(7, 27, '人口最多的国家是？', '美国', '印度', '中国', '俄罗斯', 'C', '中国人口最多（或印度，视统计年份）', 'easy'),
(7, 27, '城市化是指？', '农村人口减少', '城市人口比例增加', '农业面积扩大', '工业消失', 'B', '城市化是城市人口比重上升', 'medium'),
(7, 28, '我国首都位于哪个时区？', '东六区', '东七区', '东八区', '东九区', 'C', '北京位于东八区', 'easy');

-- 政治题目
INSERT INTO `question` (`category_id`, `knowledge_id`, `title`, `option_a`, `option_b`, `option_c`, `option_d`, `correct_answer`, `analysis`, `difficulty`) VALUES
(8, 29, '"我思故我在"是谁的名言？', '柏拉图', '亚里士多德', '笛卡尔', '苏格拉底', 'C', '笛卡尔的名言', 'medium'),
(8, 29, '马克思主义哲学的直接来源不包括？', '德国古典哲学', '英国古典政治经济学', '法国空想社会主义', '古希腊哲学', 'D', '三大来源不含古希腊哲学', 'hard'),
(8, 30, '我国根本政治制度是？', '多党合作制', '人民代表大会制度', '民族区域自治', '基层自治', 'B', '人民代表大会制度是根本政治制度', 'medium'),
(8, 30, '宪法是国家的？', '普通法律', '根本大法', '行政法规', '地方性法规', 'B', '宪法具有最高法律效力', 'easy'),
(8, 31, 'GDP 是指？', '国民收入', '国内生产总值', '进出口总额', '财政收入', 'B', 'GDP = Gross Domestic Product', 'easy'),
(8, 31, '通货膨胀是指？', '物价普遍下跌', '物价普遍上涨', '货币消失', '失业增加', 'B', '通货膨胀是物价持续上涨', 'easy');

-- 更新题目数量统计
UPDATE `category` c SET `question_count` = (SELECT COUNT(*) FROM `question` q WHERE q.category_id = c.id);
UPDATE `knowledge_point` kp SET `question_count` = (SELECT COUNT(*) FROM `question` q WHERE q.knowledge_id = kp.id);

SET FOREIGN_KEY_CHECKS = 1;

SELECT '数据库初始化完成！' AS message;
SELECT COUNT(*) AS category_count FROM category;
SELECT COUNT(*) AS knowledge_count FROM knowledge_point;
SELECT COUNT(*) AS question_count FROM question;
