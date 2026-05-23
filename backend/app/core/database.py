from sqlalchemy import create_engine
from app.models import Base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# 创建数据库引擎
# 判断是否使用 SQLite（开发环境无需 PostgreSQL）
if settings.DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        settings.DATABASE_URL,
        connect_args={"check_same_thread": False}
    )
else:
    engine = create_engine(
        settings.DATABASE_URL,
        pool_pre_ping=True,
        pool_size=10,
        max_overflow=20
    )

# 创建SessionLocal类
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base 从 app.models 共享导入

# 依赖注入：获取数据库会话
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# 初始化数据库
def init_db():
    from app.models import ip_profile, video_task, material, workflow, script
    Base.metadata.create_all(bind=engine)
