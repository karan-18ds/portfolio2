from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
import os
import shutil
from .. import crud
from .. import schemas
from ..database import SessionLocal

router = APIRouter(prefix="/posts", tags=["posts"])

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", response_model=schemas.Post)
def create_post(
    title: str = Form(...),
    content: str = Form(...),
    image: UploadFile = File(None),
    db: Session = Depends(get_db)
):
    image_url = None
    
    # Handle image upload if provided
    if image and image.filename:
        # Create uploads directory if it doesn't exist
        upload_dir = "uploads"
        os.makedirs(upload_dir, exist_ok=True)
        
        # Generate unique filename
        file_extension = os.path.splitext(image.filename)[1]
        filename = f"post_{len(os.listdir(upload_dir)) + 1}{file_extension}"
        file_path = os.path.join(upload_dir, filename)
        
        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        
        # Set image URL (you can modify this to return full URL)
        image_url = f"/uploads/{filename}"
    
    # Create post data
    post_data = schemas.PostCreate(
        title=title,
        content=content,
        image_url=image_url
    )
    
    return crud.create_post(db=db, post=post_data)

@router.get("/", response_model=list[schemas.Post])
def read_posts(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    return crud.get_posts(db=db, skip=skip, limit=limit)

@router.post("/{post_id}/comments/", response_model=schemas.Comment)
def create_comment(post_id: int, comment: schemas.CommentCreate, db: Session = Depends(get_db)):
    db_post = crud.get_post(db, post_id=post_id)
    if db_post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    return crud.create_comment(db=db, comment=comment, post_id=post_id)

@router.post("/{post_id}/like/")
def like_post(post_id: int, user_id: int = 1, db: Session = Depends(get_db)):  # Using user_id=1 for demo
    db_post = crud.get_post(db, post_id=post_id)
    if db_post is None:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Check if user already liked this post
    existing_like = crud.get_like(db, post_id=post_id, user_id=user_id)
    if existing_like:
        # Unlike: remove the like
        crud.remove_like(db, existing_like)
        return {"message": "Post unliked", "liked": False}
    else:
        # Like: add the like
        crud.create_like(db, post_id=post_id, user_id=user_id)
        return {"message": "Post liked", "liked": True}

@router.get("/{post_id}/likes/")
def get_likes_count(post_id: int, db: Session = Depends(get_db)):
    count = crud.get_likes_count(db, post_id=post_id)
    return {"post_id": post_id, "likes_count": count}
