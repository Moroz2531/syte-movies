mkdir -p ~/minio/data
chmod -R 777 ~/minio/data

docker run -d \
  --name minio \
  --restart unless-stopped \
  -p 9000:9000 \
  -p 9001:9001 \
  -e "MINIO_ROOT_USER=admin" \
  -e "MINIO_ROOT_PASSWORD=password123" \
  -v ~/minio/data:/data \
  ghcr.io/dream-faster/mirror/minio/minio:release.2025-02-18t16-25-55z server /data --console-address ":9001"

