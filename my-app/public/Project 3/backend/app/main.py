from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from . import models
from .database import engine
from .routers import posts, auth  

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# ✅ CORS setup
origins = [
    "http://localhost:5173",  # frontend URL (Vite)
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root endpoint
@app.get("/")
async def root():
    return {"message": "Welcome to the FastAPI Postgres Blog API"}

# Mount static files for serving uploaded images
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include your routers after CORS setup
app.include_router(auth.router)
app.include_router(posts.router)
