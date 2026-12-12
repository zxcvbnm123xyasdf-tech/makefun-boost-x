"""Print the Boost X post URLs from POSTS.json."""

import json
from pathlib import Path


def main() -> None:
    data = json.loads(Path(__file__).with_name("POSTS.json").read_text(encoding="utf-8"))
    for post in data["posts"]:
        print(post)


if __name__ == "__main__":
    main()
