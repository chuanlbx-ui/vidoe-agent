#!/bin/bash
set -e

echo "======================================"
echo "AI Video Agent 部署脚本"
echo "======================================"

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查Docker
check_docker() {
    if ! command -v docker &> /dev/null; then
        echo -e "${RED}错误: Docker未安装${NC}"
        echo "请访问 https://docs.docker.com/get-docker/ 安装Docker"
        exit 1
    fi
    if ! docker compose version &> /dev/null; then
        if ! command -v docker-compose &> /dev/null; then
            echo -e "${RED}错误: Docker Compose未安装${NC}"
            exit 1
        fi
    fi
    echo -e "${GREEN}✓ Docker环境检查通过${NC}"
}

# 创建.env文件
create_env() {
    ENV_FILE="backend/.env"
    if [ ! -f "$ENV_FILE" ]; then
        echo -e "${YELLOW}创建 ${ENV_FILE} 配置文件...${NC}"
        mkdir -p backend
        cat > "$ENV_FILE" << 'EOF'
# 应用配置
DEBUG=true
APP_NAME=AI Video Agent

# 数据库
DATABASE_URL=postgresql://user:pass@localhost:5432/video_agent

# Redis
REDIS_URL=redis://localhost:6379/0

# AI服务API Keys（请填入实际密钥）
DEEPSEEK_API_KEY=your_deepseek_api_key
VOLCENGINE_TTS_APPID=your_volcengine_appid
VOLCENGINE_TTS_ACCESS_KEY=your_volcengine_access_key
VOLCENGINE_TTS_SECRET_KEY=your_volcengine_secret_key
HEYGEN_API_KEY=your_heygen_api_key

# 对象存储（可选）
OSS_ENDPOINT=your_oss_endpoint
OSS_ACCESS_KEY=your_oss_access_key
OSS_SECRET_KEY=your_oss_secret_key
OSS_BUCKET=video-agent

# 视频处理
FFMPEG_PATH=ffmpeg
TEMP_DIR=/tmp/video_agent
EOF
        echo -e "${GREEN}✓ 配置文件已创建: ${ENV_FILE}${NC}"
        echo -e "${YELLOW}  请编辑填入实际的API密钥${NC}"
    fi
}

# 拉取最新代码
pull_code() {
    if [ -d ".git" ]; then
        echo -e "${YELLOW}拉取最新代码...${NC}"
        git pull origin main || git pull origin master || true
    fi
}

# 构建并启动
deploy() {
    echo -e "${YELLOW}构建Docker镜像...${NC}"
    docker compose build --no-cache 2>/dev/null || docker-compose build --no-cache

    echo -e "${YELLOW}启动服务...${NC}"
    docker compose up -d 2>/dev/null || docker-compose up -d

    echo -e "${YELLOW}等待服务启动...${NC}"
    sleep 10

    # 检查后端健康状态
    echo ""
    echo -e "${YELLOW}检查服务状态...${NC}"
    if curl -sf http://localhost:8000/health > /dev/null 2>&1; then
        echo -e "${GREEN}✓ 后端服务健康 (http://localhost:8000)${NC}"
    else
        echo -e "${RED}✗ 后端服务异常，请查看日志: docker compose logs backend${NC}"
    fi

    # 检查前端
    if curl -sf http://localhost:3000 > /dev/null 2>&1; then
        echo -e "${GREEN}✓ 前端服务健康 (http://localhost:3000)${NC}"
    else
        echo -e "${YELLOW}⚠ 前端服务可能还在启动中 (http://localhost:3000)${NC}"
    fi

    # 检查Nginx
    if curl -sf http://localhost:80 > /dev/null 2>&1; then
        echo -e "${GREEN}✓ Nginx代理正常 (http://localhost:80)${NC}"
    fi

    # 数据库状态
    echo ""
    docker compose ps 2>/dev/null || docker-compose ps
}

# 查看日志
show_logs() {
    SERVICE="${2:-}"
    if [ -n "$SERVICE" ]; then
        docker compose logs -f "$SERVICE" 2>/dev/null || docker-compose logs -f "$SERVICE"
    else
        docker compose logs --tail=50 2>/dev/null || docker-compose logs --tail=50
    fi
}

# 停止服务
stop() {
    echo -e "${YELLOW}停止服务...${NC}"
    docker compose down 2>/dev/null || docker-compose down
    echo -e "${GREEN}✓ 服务已停止${NC}"
}

# 重启服务
restart() {
    stop
    deploy
}

# 查看状态
status() {
    docker compose ps 2>/dev/null || docker-compose ps
}

# 显示帮助
show_help() {
    echo "用法: $0 [命令] [服务名]"
    echo ""
    echo "命令:"
    echo "  deploy        部署/更新服务（默认）"
    echo "  logs [服务]   查看日志（可指定 backend/frontend/celery-worker/redis/postgres）"
    echo "  stop          停止所有服务"
    echo "  restart       重启所有服务"
    echo "  status        查看服务状态"
    echo "  help          显示帮助"
    echo ""
    echo "示例:"
    echo "  $0 deploy          # 完整部署"
    echo "  $0 logs backend    # 查看后端日志"
    echo "  $0 restart         # 重启服务"
}

# 主逻辑
case "${1:-deploy}" in
    deploy)
        check_docker
        create_env
        pull_code
        deploy
        echo ""
        echo -e "${GREEN}======================================"
        echo " 部署完成!"
        echo "======================================${NC}"
        echo ""
        echo "  前端地址:  http://localhost:3000"
        echo "  后端API:   http://localhost:8000"
        echo "  API文档:   http://localhost:8000/docs"
        echo "  Nginx入口: http://localhost:80"
        echo ""
        echo -e "${YELLOW}首次部署请编辑 backend/.env 填入实际API密钥${NC}"
        ;;
    logs)
        show_logs "$@"
        ;;
    stop)
        stop
        ;;
    restart)
        restart
        ;;
    status)
        status
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo -e "${RED}未知命令: $1${NC}"
        show_help
        exit 1
        ;;
esac
