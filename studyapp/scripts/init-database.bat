@echo off
chcp 65001 >nul
echo ========================================
echo   刷题学习 App - 数据库初始化工具
echo ========================================
echo.

set /p DB_PASSWORD=请输入 MySQL root 密码（与 application.properties 一致）:

mysql -u root -p%DB_PASSWORD% < "%~dp0..\src\main\resources\init-database.sql"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [成功] 数据库 studyapp 已创建并导入数据！
) else (
    echo.
    echo [失败] 请检查 MySQL 是否启动、密码是否正确。
    echo 也可手动执行: mysql -u root -p ^< init-database.sql
)

pause
