#!/usr/bin/env python3
"""数据库初始化脚本

用法:
    python scripts/init_db.py
"""
import asyncio
import sys
import os

# 将backend目录加入路径
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'backend'))

from app.core.database import async_engine
from app.models.ip_profile import Base as IPBase
from app.models.video_task import Base as TaskBase


async def init_db():
    """初始化数据库 - 创建所有表"""
    print("=" * 50)
    print("AI Video Agent 数据库初始化")
    print("=" * 50)

    async with async_engine.begin() as conn:
        print("\n创建表结构...")

        # 收集所有模型的metadata
        all_metadata = []
        for base in [IPBase, TaskBase]:
            if hasattr(base, 'metadata'):
                all_metadata.append(base.metadata)
                tables = list(base.metadata.tables.keys())
                print(f"  - {base.__name__}: {', '.join(tables)}")

        # 创建表
        for metadata in all_metadata:
            await conn.run_sync(metadata.create_all)

        print("\n✓ 数据库初始化完成")

    await async_engine.dispose()


async def drop_db():
    """删除所有表（危险操作）"""
    confirm = input("⚠️  确认删除所有表？此操作不可逆！(yes/no): ")
    if confirm.lower() != 'yes':
        print("已取消")
        return

    async with async_engine.begin() as conn:
        for base in [TaskBase, IPBase]:
            if hasattr(base, 'metadata'):
                await conn.run_sync(base.metadata.drop_all)

        print("✓ 所有表已删除")

    await async_engine.dispose()


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == '--drop':
        asyncio.run(drop_db())
    else:
        asyncio.run(init_db())
