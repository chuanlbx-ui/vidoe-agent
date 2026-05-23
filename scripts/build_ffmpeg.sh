#!/bin/bash
# FFmpeg 编译脚本
# 支持自定义编译选项，包含常用编解码器

set -e

FFMPEG_VERSION="6.1"
PREFIX="/usr/local"
BUILD_DIR="/tmp/ffmpeg-build"

echo "开始编译 FFmpeg ${FFMPEG_VERSION}..."

# 创建构建目录
mkdir -p ${BUILD_DIR}
cd ${BUILD_DIR}

# 下载FFmpeg源码
if [ ! -f "ffmpeg-${FFMPEG_VERSION}.tar.bz2" ]; then
    wget https://ffmpeg.org/releases/ffmpeg-${FFMPEG_VERSION}.tar.bz2
fi

tar -xjf ffmpeg-${FFMPEG_VERSION}.tar.bz2
cd ffmpeg-${FFMPEG_VERSION}

# 配置编译选项
./configure \
    --prefix=${PREFIX} \
    --enable-gpl \
    --enable-version3 \
    --enable-nonfree \
    --enable-libx264 \
    --enable-libx265 \
    --enable-libvpx \
    --enable-libfdk-aac \
    --enable-libmp3lame \
    --enable-libopus \
    --enable-libass \
    --enable-libfreetype \
    --enable-libfontconfig \
    --enable-libpulsar \
    --enable-videotoolbox \
    --enable-hardcoded-tables \
    --enable-shared \
    --enable-pthreads \
    --enable-openssl

# 编译和安装
make -j$(nproc)
make install

# 更新动态链接库
ldconfig

# 验证安装
ffmpeg -version

echo "✓ FFmpeg ${FFMPEG_VERSION} 编译安装成功"
echo "路径: ${PREFIX}/bin/ffmpeg"
