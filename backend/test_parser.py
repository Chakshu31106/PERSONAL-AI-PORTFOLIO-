from app.file_parser import extract_text_from_file

filename = "sample.txt"

content = b"""
Software Engineering Intern

Required Skills:
Python, C++, React and FastAPI.
"""

result = extract_text_from_file(filename, content)

print(result)