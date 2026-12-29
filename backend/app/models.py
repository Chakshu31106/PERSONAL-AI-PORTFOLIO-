from pydantic import BaseModel, Field
from typing import Literal

class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    question: str = Field(
        min_length=2,
        max_length=1000
    )

    history: list[Message] = Field(
        default_factory=list
    )


class ChatResponse(BaseModel):
    answer: str

class JobMatchRequest(BaseModel):
    job_description: str = Field(
        min_length=50,
        max_length=12000
    )

class JobMatchResponse(BaseModel):
    # AI-generated explanation
    overall_assessment: str
    strengths: list[str]
    gaps: list[str]
    project_analysis: list[str]
    recruiter_note: str

    # Job description analysis
    role_summary: str

    required_skills: list[str]
    preferred_skills: list[str]

    matched_skills: list[str]
    missing_skills: list[str]

    matched_required: list[str]
    missing_required: list[str]

    matched_preferred: list[str]
    missing_preferred: list[str]

    match_percentage: float

    relevant_projects: list[str]
    matched_evidence: dict[str, list[str]]

    limitations: list[str]