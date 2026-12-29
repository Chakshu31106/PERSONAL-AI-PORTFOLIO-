
import fitz
import pymupdf
from docx import Document
from io import BytesIO


def extract_text_from_file(filename: str, file_content: bytes) -> str:

    extension = filename.lower().split(".")[-1]

    # Extract text from PDF
    if extension == "pdf":

        pdf = pymupdf.open(
       stream=file_content,
       filetype="pdf"
       )
        text = ""

        for page in pdf:
            text += page.get_text() + "\n"

        pdf.close()

    # Extract text from DOCX
    elif extension == "docx":

        document = Document(BytesIO(file_content))

        text = "\n".join(
            paragraph.text
            for paragraph in document.paragraphs
        )

    # Extract text from TXT
    elif extension == "txt":

        text = file_content.decode("utf-8")

    else:
        raise ValueError(
            "Unsupported file format. Use PDF, DOCX or TXT."
        )

    text = text.strip()

    if not text:
        raise ValueError(
            "No readable text found in the uploaded file."
        )

    return text
