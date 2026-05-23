"""
IP人设管理接口测试
"""
import pytest
from fastapi.testclient import TestClient


class TestIPProfile:
    """IP人设管理测试套件"""

    def test_create_ip_profile(self, client: TestClient):
        """测试创建IP人设"""
        response = client.post(
            "/api/v1/ip-profiles/",
            json={
                "name": "测试IP",
                "avatar_url": "https://example.com/avatar.png",
                "voice_id": "zh-CN-Xiaoxiao",
                "voice_params": {"speed": 1.0, "pitch": 1.0},
                "style": {"tone": "friendly"},
                "description": "测试描述"
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "测试IP"
        assert "id" in data

    def test_create_ip_profile_minimal(self, client: TestClient):
        """测试创建最小信息IP人设"""
        response = client.post(
            "/api/v1/ip-profiles/",
            json={"name": "最小IP"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "最小IP"

    def test_list_ip_profiles(self, client: TestClient):
        """测试获取IP人设列表"""
        # 先创建一条
        client.post(
            "/api/v1/ip-profiles/",
            json={"name": "测试IP1"}
        )
        client.post(
            "/api/v1/ip-profiles/",
            json={"name": "测试IP2"}
        )

        response = client.get("/api/v1/ip-profiles/")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) >= 2

    def test_get_ip_profile(self, client: TestClient):
        """测试获取单个IP人设"""
        # 先创建
        create_resp = client.post(
            "/api/v1/ip-profiles/",
            json={"name": "详情测试IP"}
        )
        profile_id = create_resp.json()["id"]

        # 获取详情
        response = client.get(f"/api/v1/ip-profiles/{profile_id}")
        assert response.status_code == 200
        data = response.json()
        assert data["name"] == "详情测试IP"
        assert data["id"] == profile_id

    def test_get_ip_profile_not_found(self, client: TestClient):
        """测试获取不存在的IP人设"""
        response = client.get("/api/v1/ip-profiles/99999")
        assert response.status_code == 404

    def test_update_ip_profile(self, client: TestClient):
        """测试更新IP人设"""
        # 先创建
        create_resp = client.post(
            "/api/v1/ip-profiles/",
            json={"name": "待更新IP", "description": "原始描述"}
        )
        profile_id = create_resp.json()["id"]

        # 更新
        response = client.put(
            f"/api/v1/ip-profiles/{profile_id}",
            json={"name": "更新后IP", "description": "新描述"}
        )
        assert response.status_code == 200
        assert "updated" in response.json()["message"].lower()

        # 验证更新
        get_resp = client.get(f"/api/v1/ip-profiles/{profile_id}")
        assert get_resp.json()["name"] == "更新后IP"

    def test_update_ip_profile_not_found(self, client: TestClient):
        """测试更新不存在的IP人设"""
        response = client.put(
            "/api/v1/ip-profiles/99999",
            json={"name": "新名称"}
        )
        assert response.status_code == 404

    def test_delete_ip_profile(self, client: TestClient):
        """测试删除IP人设"""
        # 先创建
        create_resp = client.post(
            "/api/v1/ip-profiles/",
            json={"name": "待删除IP"}
        )
        profile_id = create_resp.json()["id"]

        # 删除
        response = client.delete(f"/api/v1/ip-profiles/{profile_id}")
        assert response.status_code == 200
        assert "deleted" in response.json()["message"].lower()

        # 验证已删除
        get_resp = client.get(f"/api/v1/ip-profiles/{profile_id}")
        assert get_resp.status_code == 404

    def test_delete_ip_profile_not_found(self, client: TestClient):
        """测试删除不存在的IP人设"""
        response = client.delete("/api/v1/ip-profiles/99999")
        assert response.status_code == 404

    def test_ip_profile_with_full_attributes(self, client: TestClient):
        """测试完整属性IP人设"""
        full_data = {
            "name": "完整属性IP",
            "avatar_url": "https://example.com/avatar.png",
            "voice_id": "zh-CN-XiaoxiaoNeural",
            "voice_params": {
                "speed": 1.2,
                "pitch": 0.9,
                "volume": 0.8
            },
            "style": {
                "tone": "professional",
                "pace": "moderate",
                "emotion": "confident"
            },
            "description": "这是一个具有完整属性的测试IP人设"
        }

        response = client.post("/api/v1/ip-profiles/", json=full_data)
        assert response.status_code == 200
        profile_id = response.json()["id"]

        # 验证保存的数据
        get_resp = client.get(f"/api/v1/ip-profiles/{profile_id}")
        assert get_resp.status_code == 200
        data = get_resp.json()
        assert data["name"] == full_data["name"]
        assert data["avatar_url"] == full_data["avatar_url"]
        assert data["voice_id"] == full_data["voice_id"]
