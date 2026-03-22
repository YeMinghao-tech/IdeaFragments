from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth, diaries, tags

# 创建数据库表
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="灵感碎片 API",
    description="一个简洁的日记应用后端 API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS 配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(auth.router)
app.include_router(diaries.router)
app.include_router(tags.router)


@app.get("/")
def root():
    return {"message": "灵感碎片 API", "docs": "/docs"}


@app.get("/health")
def health_check():
    return {"status": "ok"}
