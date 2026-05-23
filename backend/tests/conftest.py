"""
测试配置文件
使用内存SQLite数据库进行测试
"""
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.core.database import get_db
from app.models.ip_profile import Base as IPProfileBase
from app.models.video_task import Base as VideoTaskBase


# 测试数据库 - 使用内存SQLite
TEST_DATABASE_URL = "sqlite:///:memory:"

# 创建同步测试引擎
test_engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

# 创建测试Session
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


def override_get_db():
    """覆盖数据库依赖"""
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


@pytest.fixture(scope="function")
def db_session():
    """创建测试数据库会话"""
    # 创建所有表
    IPProfileBase.metadata.create_all(bind=test_engine)
    VideoTaskBase.metadata.create_all(bind=test_engine)

    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        # 清理所有表
        IPProfileBase.metadata.drop_all(bind=test_engine)
        VideoTaskBase.metadata.drop_all(bind=test_engine)


@pytest.fixture(scope="function")
def client(db_session):
    """创建测试客户端"""
    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    # 清理依赖覆盖
    app.dependency_overrides.clear()


@pytest.fixture(scope="function")
def sample_ip_profile(client):
    """创建样例IP人设"""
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
    return response.json()
