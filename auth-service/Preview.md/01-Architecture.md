# Kiến trúc hệ thống

Frontend (NextJS)
↓ HTTP
API Gateway (NestJS)
↓ gRPC
Auth Service (Spring Boot)
↓
DB_AUTH

API Gateway
↓
WMS Service (NestJS)
↓
DB_WMS
