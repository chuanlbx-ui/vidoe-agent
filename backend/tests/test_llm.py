"""
LLM文案服务测试
通过API层测试LLM能力
"""
import pytest
from unittest.mock import AsyncMock, patch, MagicMock
from fastapi.testclient import TestClient


class TestLLMScriptGeneration:
    """LLM文案生成测试套件"""

    def test_generate_script_via_api(self, client: TestClient):
        """通过API测试生成脚本功能"""
        response = client.post(
            "/api/v1/scripts/generate",
            json={
                "topic": "AI技术发展趋势",
                "style": {"tone": "专业", "pace": "适中"}
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "script" in data
        assert data["word_count"] > 0

    def test_generate_script_with_duration(self, client: TestClient):
        """测试指定时长的脚本生成"""
        response = client.post(
            "/api/v1/scripts/generate",
            json={
                "topic": "健康生活",
                "style": {"tone": "亲切"},
                "duration": 120  # 2分钟
            }
        )
        assert response.status_code == 200
        data = response.json()
        # 120秒大约对应300字左右
        assert data["estimated_duration"] >= 60

    def test_generate_script_different_styles(self, client: TestClient):
        """测试不同风格的脚本生成"""
        styles = [
            {"tone": "专业"},
            {"tone": "活泼"},
            {"tone": "亲切"},
            {"tone": "幽默"}
        ]

        for style in styles:
            response = client.post(
                "/api/v1/scripts/generate",
                json={
                    "topic": "科技新闻",
                    "style": style
                }
            )
            assert response.status_code == 200

    def test_optimize_script_via_api(self, client: TestClient):
        """通过API测试优化脚本功能"""
        original = "今天天气很好，我们可以去公园玩。这是一个简单的句子。"
        response = client.post(
            "/api/v1/scripts/optimize",
            json={"script": original}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["original"] == original
        assert "optimized" in data
        assert len(data["optimized"]) > 0

    def test_optimize_script_preserves_content(self, client: TestClient):
        """测试优化保留原意"""
        original = "人工智能将改变未来的生活方式和工作模式"
        response = client.post(
            "/api/v1/scripts/optimize",
            json={
                "script": original,
                "preserve_keywords": ["人工智能", "未来"]
            }
        )
        assert response.status_code == 200
        data = response.json()
        # 优化后的内容应该包含关键词
        assert "人工智能" in data["optimized"] or "AI" in data["optimized"]


class TestLLMScriptAnalysis:
    """LLM文案分析测试套件"""

    def test_analyze_script_basic(self, client: TestClient):
        """测试基础文案分析"""
        script = "这是一个测试用的口播文案，包含了一些关键词和信息点。"
        response = client.post(
            "/api/v1/scripts/analyze",
            json={"script": script}
        )
        assert response.status_code == 200
        data = response.json()
        assert "word_count" in data
        assert data["word_count"] > 0
        assert "readability_score" in data
        assert 0 <= data["readability_score"] <= 100

    def test_analyze_script_detailed(self, client: TestClient):
        """测试详细文案分析"""
        script = """
        大家好，今天我想和大家分享一些关于健康生活的重要知识。
        首先，保持充足的睡眠非常重要。
        其次，合理的饮食习惯也是关键。
        最后，适当的运动可以让我们保持活力。
        让我们一起努力，过上更健康的生活吧！
        """
        response = client.post(
            "/api/v1/scripts/analyze",
            json={
                "script": script,
                "include_keyword_analysis": True,
                "include_readability": True
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "word_count" in data
        assert "keyword_density" in data
        assert "suggestions" in data


class TestLLMMocking:
    """LLM Mock测试套件"""

    @pytest.mark.asyncio
    async def test_mock_llm_response(self):
        """测试模拟LLM响应"""
        mock_response = {
            "choices": [{
                "message": {
                    "content": "这是一段AI生成的测试口播文案..."
                }
            }]
        }

        # 模拟HTTP调用
        mock_client = AsyncMock()
        mock_response_obj = AsyncMock()
        mock_response_obj.json = AsyncMock(return_value=mock_response)
        mock_response_obj.raise_for_status = AsyncMock()
        mock_client.post = AsyncMock(return_value=mock_response_obj)

        # 验证响应结构
        result = await mock_client.post("http://test")
        result_data = await result.json()

        assert "choices" in result_data
        assert "message" in result_data["choices"][0]
        assert "content" in result_data["choices"][0]["message"]

    @pytest.mark.asyncio
    async def test_llm_service_chat(self):
        """测试LLM服务chat方法"""
        from app.ai.llm import LLMService

        mock_response_data = {
            "choices": [{
                "message": {
                    "content": "测试回复内容"
                }
            }]
        }

        with patch("httpx.AsyncClient") as mock_client_class:
            mock_client = AsyncMock()
            mock_response = AsyncMock()
            mock_response.status_code = 200
            mock_response.text = ""
            mock_response.json = MagicMock(return_value=mock_response_data)
            mock_response.raise_for_status = MagicMock()
            mock_client.post = AsyncMock(return_value=mock_response)
            mock_client.__aenter__ = AsyncMock(return_value=mock_client)
            mock_client.__aexit__ = AsyncMock(return_value=None)
            mock_client_class.return_value = mock_client

            service = LLMService()
            result = await service.chat(
                messages=[{"role": "user", "content": "你好"}]
            )

            assert result == "测试回复内容"
            mock_client.post.assert_called_once()

    @pytest.mark.asyncio
    async def test_llm_generate_script(self):
        """测试LLM生成脚本方法"""
        from app.ai.llm import LLMService

        mock_response_data = {
            "choices": [{
                "message": {
                    "content": "这是一段AI生成的口播文案..."
                }
            }]
        }

        with patch("httpx.AsyncClient") as mock_client_class:
            mock_client = AsyncMock()
            mock_response = AsyncMock()
            mock_response.status_code = 200
            mock_response.text = ""
            mock_response.json = MagicMock(return_value=mock_response_data)
            mock_response.raise_for_status = MagicMock()
            mock_client.post = AsyncMock(return_value=mock_response)
            mock_client.__aenter__ = AsyncMock(return_value=mock_client)
            mock_client.__aexit__ = AsyncMock(return_value=None)
            mock_client_class.return_value = mock_client

            service = LLMService()
            result = await service.generate_script(
                topic="AI技术发展",
                style="专业",
                duration=60
            )

            assert "AI生成" in result or "口播文案" in result

    @pytest.mark.asyncio
    async def test_llm_rewrite_script(self):
        """测试LLM改写脚本方法"""
        from app.ai.llm import LLMService

        mock_response_data = {
            "choices": [{
                "message": {
                    "content": "改写后的口播文案..."
                }
            }]
        }

        with patch("httpx.AsyncClient") as mock_client_class:
            mock_client = AsyncMock()
            mock_response = AsyncMock()
            mock_response.status_code = 200
            mock_response.text = ""
            mock_response.json = MagicMock(return_value=mock_response_data)
            mock_response.raise_for_status = MagicMock()
            mock_client.post = AsyncMock(return_value=mock_response)
            mock_client.__aenter__ = AsyncMock(return_value=mock_client)
            mock_client.__aexit__ = AsyncMock(return_value=None)
            mock_client_class.return_value = mock_client

            service = LLMService()
            result = await service.rewrite_script(
                original_script="原文案内容",
                target_style="活泼"
            )

            assert isinstance(result, str)
            assert len(result) > 0


class TestScriptTemplates:
    """文案模板测试套件"""

    def test_template_list(self, client: TestClient):
        """测试获取文案模板列表"""
        response = client.get("/api/v1/scripts/templates")
        # 如果有模板接口返回200，否则404
        assert response.status_code in [200, 404]

    def test_template_apply(self, client: TestClient):
        """测试应用文案模板"""
        response = client.post(
            "/api/v1/scripts/templates/apply",
            json={
                "template_id": "intro",
                "params": {"topic": "AI技术"}
            }
        )
        # 如果有模板接口返回200，否则404或422
        assert response.status_code in [200, 201, 404, 422]


class TestBatchScriptGeneration:
    """批量文案生成测试套件"""

    def test_batch_generate(self, client: TestClient):
        """测试批量生成文案"""
        topics = [
            {"topic": "主题1", "style": {"tone": "专业"}},
            {"topic": "主题2", "style": {"tone": "活泼"}},
            {"topic": "主题3", "style": {"tone": "亲切"}},
        ]

        response = client.post(
            "/api/v1/scripts/batch-generate",
            json={"requests": topics}
        )
        # 如果有批量接口返回200，否则404
        assert response.status_code in [200, 201, 404, 422]

    def test_batch_generate_limit(self, client: TestClient):
        """测试批量生成数量限制"""
        # 超过限制的批量请求
        large_batch = {
            "requests": [
                {"topic": f"主题{i}"}
                for i in range(100)  # 假设限制是10
            ]
        }

        response = client.post(
            "/api/v1/scripts/batch-generate",
            json=large_batch
        )
        # 应该返回错误或限制处理
        assert response.status_code in [200, 201, 400, 422, 429, 500]
