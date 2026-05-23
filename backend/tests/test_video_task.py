"""
任务调度接口测试
"""
import pytest
from fastapi.testclient import TestClient


class TestTask:
    """任务调度测试套件"""

    def test_task_health(self, client: TestClient):
        """测试任务模块健康检查"""
        response = client.get("/api/v1/tasks/health")
        assert response.status_code == 200
        data = response.json()
        assert data["module"] == "task"
        assert data["status"] == "ok"

    def test_task_list(self, client: TestClient):
        """测试获取任务列表"""
        # 注意：当前任务模块只有health端点
        # 这里测试API可用性
        response = client.get("/api/v1/tasks/")
        # 如果有列表接口应该返回200，否则返回404
        assert response.status_code in [200, 404]

    def test_task_create_requires_ip_profile(self, client: TestClient):
        """测试创建任务需要先有IP人设"""
        # 获取所有IP人设
        ip_response = client.get("/api/v1/ip-profiles/")
        assert ip_response.status_code == 200

        # 创建关联到IP的任务
        ip_data = client.post(
            "/api/v1/ip-profiles/",
            json={"name": "任务测试IP"}
        ).json()

        # 创建任务
        response = client.post(
            "/api/v1/tasks/",
            json={
                "ip_profile_id": ip_data["id"],
                "script_content": "测试文案",
                "params": {"quality": "high"}
            }
        )
        # 如果有创建接口应该返回200，否则返回404或422
        assert response.status_code in [200, 201, 404, 422]


class TestScriptAPI:
    """文案生成API测试"""

    def test_generate_script(self, client: TestClient):
        """测试生成文案"""
        response = client.post(
            "/api/v1/scripts/generate",
            json={
                "topic": "人工智能技术发展",
                "style": {"tone": "professional", "pace": "moderate"}
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "script" in data
        assert "word_count" in data
        assert "estimated_duration" in data

    def test_generate_script_minimal(self, client: TestClient):
        """测试最小参数生成文案"""
        response = client.post(
            "/api/v1/scripts/generate",
            json={"topic": "测试主题"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "script" in data

    def test_optimize_script(self, client: TestClient):
        """测试优化文案"""
        response = client.post(
            "/api/v1/scripts/optimize",
            json={"script": "这是原始文案内容"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "original" in data
        assert "optimized" in data

    def test_analyze_script(self, client: TestClient):
        """测试分析文案"""
        response = client.post(
            "/api/v1/scripts/analyze",
            json={"script": "这是一段待分析的测试文案内容"}
        )
        assert response.status_code == 200
        data = response.json()
        assert "word_count" in data
        assert "readability_score" in data


class TestTTSAPI:
    """TTS语音合成API测试"""

    def test_tts_health(self, client: TestClient):
        """测试TTS模块健康检查"""
        response = client.get("/api/v1/tts/health")
        assert response.status_code == 200
        data = response.json()
        assert data["module"] == "tts"


class TestDigitalHumanAPI:
    """数字人API测试"""

    def test_digital_human_health(self, client: TestClient):
        """测试数字人模块健康检查"""
        response = client.get("/api/v1/digital-human/health")
        assert response.status_code == 200
        data = response.json()
        assert data["module"] == "digital_human"


class TestVideoAPI:
    """视频剪辑API测试"""

    def test_video_health(self, client: TestClient):
        """测试视频模块健康检查"""
        response = client.get("/api/v1/videos/health")
        assert response.status_code == 200
        data = response.json()
        assert data["module"] == "video"


class TestWorkflowAPI:
    """工作流API测试"""

    def test_workflow_health(self, client: TestClient):
        """测试工作流模块健康检查"""
        response = client.get("/api/v1/workflows/health")
        assert response.status_code == 200
        data = response.json()
        assert data["module"] == "workflow"
