
import json
from pathlib import Path


# Locate backend/data/profile.json
BASE_DIR = Path(__file__).resolve().parent.parent
PROFILE_PATH = BASE_DIR / "data" / "profile.json"


def load_profile():
    """
    Load the portfolio owner's information
    from profile.json.
    """

    if not PROFILE_PATH.exists():
        raise FileNotFoundError(
            f"Profile file not found: {PROFILE_PATH}"
        )

    with open(PROFILE_PATH, "r", encoding="utf-8") as file:
        profile = json.load(file)

    return profile


def get_profile_context():
    """
    Return the profile as formatted text
    that can later be provided to the LLM.
    """

    profile = load_profile()

    return json.dumps(
        profile,
        indent=4,
        ensure_ascii=False
    )


def get_profile_section(section):
    """
    Retrieve a particular section of the profile.
    Example: get_profile_section("projects")
    """

    profile = load_profile()

    if section not in profile:
        return None

    return profile[section]
