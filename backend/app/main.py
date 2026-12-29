
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi import UploadFile, File
from app.file_parser import extract_text_from_file
from app.models import JobMatchRequest, JobMatchResponse
from app.job_match import analyze_job
from app.profile import (
    load_profile,
    get_profile_section
)

from app.models import ChatRequest, ChatResponse
from app.chat import generate_answer


app = FastAPI(
    title="AI Portfolio",
    description="An AI-powered interactive portfolio",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://chakshu-portfolio-steel.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to my AI Portfolio!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "running"
    }


@app.get("/profile")
def get_profile():
    try:
        return load_profile()

    except (FileNotFoundError, ValueError):
        raise HTTPException(
            status_code=500,
            detail="Could not load profile"
        )


@app.get("/profile/{section}")
def get_section(section: str):

    result = get_profile_section(section)

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Profile section not found"
        )

    return result


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    try:
        answer = generate_answer(
            request.question,
            request.history
        )

        return ChatResponse(answer=answer)

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="Unable to generate an AI response"
        )

@app.post("/analyze-job/upload", response_model=JobMatchResponse)
async def analyze_job_upload(file: UploadFile = File(...)):

    try:
        # Step 1: Check file extension
        filename = file.filename or ""

        if not filename.lower().endswith((".pdf", ".docx", ".txt")):
            raise HTTPException(
                status_code=400,
                detail="Only PDF, DOCX and TXT files are supported"
            )

        # Step 2: Read uploaded file
        file_content = await file.read()

        # Step 3: Extract text
        job_description = extract_text_from_file(
            filename,
            file_content
        )

        # Step 4: Validate extracted text length
        if len(job_description) < 50:
            raise HTTPException(
                status_code=400,
                detail="Job description is too short"
            )

        if len(job_description) > 12000:
            raise HTTPException(
                status_code=400,
                detail="Job description is too long"
            )

        # Step 5: Analyze the extracted job description
        result = analyze_job(job_description)

        return JobMatchResponse(**result)

    except HTTPException:
        raise

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except Exception as e:
        print("UPLOAD ANALYSIS ERROR:", repr(e))

        raise HTTPException(
            status_code=502,
            detail="Unable to analyze uploaded job description"
        )

    finally:
        await file.close()

@app.post("/analyze-job", response_model=JobMatchResponse)
def analyze_job_endpoint(request: JobMatchRequest):
    try:
        result = analyze_job(request.job_description)
        return JobMatchResponse(**result)

    except Exception as e:
        print("JOB ANALYSIS ERROR:", repr(e))
        raise HTTPException(
            status_code=502,
            detail="Unable to analyze the job description"
        )