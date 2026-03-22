from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.models import User, Diary, Tag
from app.schemas.schemas import DiaryCreate, DiaryUpdate, DiaryResponse
from app.auth import get_current_user

router = APIRouter(prefix="/api/diaries", tags=["日记"])


@router.get("", response_model=List[DiaryResponse])
def get_diaries(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    tag_id: Optional[str] = None,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """获取日记列表（支持筛选）"""
    query = db.query(Diary).filter(Diary.user_id == current_user.id)

    # 按标签筛选
    if tag_id:
        query = query.filter(Diary.tags.any(Tag.id == tag_id))

    # 按日期范围筛选
    if start_date:
        query = query.filter(Diary.created_at >= start_date)
    if end_date:
        query = query.filter(Diary.created_at <= end_date)

    # 搜索内容
    if search:
        query = query.filter(Diary.content.contains(search))

    diaries = query.order_by(Diary.created_at.desc()).offset(skip).limit(limit).all()
    return diaries


@router.get("/{diary_id}", response_model=DiaryResponse)
def get_diary(
    diary_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """获取单条日记"""
    diary = db.query(Diary).filter(
        Diary.id == diary_id,
        Diary.user_id == current_user.id
    ).first()

    if not diary:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="日记不存在"
        )

    return diary


@router.post("", response_model=DiaryResponse, status_code=status.HTTP_201_CREATED)
def create_diary(
    diary_data: DiaryCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """创建日记"""
    # 获取标签
    tags = []
    if diary_data.tag_ids:
        tags = db.query(Tag).filter(
            Tag.id.in_(diary_data.tag_ids),
            Tag.user_id == current_user.id
        ).all()

    new_diary = Diary(
        content=diary_data.content,
        images=diary_data.images or [],
        user_id=current_user.id,
        tags=tags
    )

    db.add(new_diary)
    db.commit()
    db.refresh(new_diary)

    return new_diary


@router.put("/{diary_id}", response_model=DiaryResponse)
def update_diary(
    diary_id: str,
    diary_data: DiaryUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """更新日记"""
    diary = db.query(Diary).filter(
        Diary.id == diary_id,
        Diary.user_id == current_user.id
    ).first()

    if not diary:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="日记不存在"
        )

    # 更新字段
    if diary_data.content is not None:
        diary.content = diary_data.content
    if diary_data.images is not None:
        diary.images = diary_data.images

    # 更新标签
    if diary_data.tag_ids is not None:
        tags = db.query(Tag).filter(
            Tag.id.in_(diary_data.tag_ids),
            Tag.user_id == current_user.id
        ).all()
        diary.tags = tags

    db.commit()
    db.refresh(diary)

    return diary


@router.delete("/{diary_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_diary(
    diary_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """删除日记"""
    diary = db.query(Diary).filter(
        Diary.id == diary_id,
        Diary.user_id == current_user.id
    ).first()

    if not diary:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="日记不存在"
        )

    db.delete(diary)
    db.commit()
