#!/usr/bin/env python3
"""Validate important VORAVA repository links and basic prototype integrity.

Uses only the Python standard library. External URLs are intentionally not
fetched: network availability and third-party changes should not make this
repository's deterministic quality check flaky.
"""

from __future__ import annotations

import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
MARKDOWN_LINK = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")
FENCE = re.compile(r"^\s{0,3}(`{3,}|~{3,})")


class PrototypeParser(HTMLParser):
    """Collect basic HTML metadata and detect duplicate element IDs."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.duplicate_ids: set[str] = set()
        self.has_title = False
        self.has_viewport = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key.lower(): value for key, value in attrs}
        element_id = values.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicate_ids.add(element_id)
            self.ids.add(element_id)

        if tag.lower() == "title":
            self.has_title = True
        if tag.lower() == "meta" and (values.get("name") or "").lower() == "viewport":
            self.has_viewport = True


def markdown_without_fenced_code(source: str) -> str:
    """Avoid treating example code blocks as live Markdown links."""
    kept: list[str] = []
    fence_char: str | None = None
    fence_len = 0

    for line in source.splitlines():
        match = FENCE.match(line)
        if match:
            fence = match.group(1)
            char = fence[0]
            if fence_char is None:
                fence_char = char
                fence_len = len(fence)
            elif char == fence_char and len(fence) >= fence_len:
                fence_char = None
                fence_len = 0
            continue
        if fence_char is None:
            kept.append(line)

    return "\n".join(kept)


def check_markdown_links() -> list[str]:
    errors: list[str] = []
    markdown_files = sorted(ROOT.rglob("*.md"))

    for markdown_file in markdown_files:
        if any(part in {".git", "node_modules"} for part in markdown_file.parts):
            continue

        source = markdown_without_fenced_code(markdown_file.read_text(encoding="utf-8"))
        for match in MARKDOWN_LINK.finditer(source):
            raw_target = match.group(1).strip()
            if not raw_target:
                continue

            # Strip an optional Markdown title and surrounding angle brackets.
            target_token = raw_target.split(maxsplit=1)[0].strip()
            if target_token.startswith("<") and target_token.endswith(">"):
                target_token = target_token[1:-1]

            parsed = urlsplit(target_token)
            if parsed.scheme or parsed.netloc or not parsed.path:
                continue

            decoded_path = unquote(parsed.path)
            if decoded_path.startswith("/"):
                destination = ROOT / decoded_path.lstrip("/")
            else:
                destination = markdown_file.parent / decoded_path

            if not destination.exists():
                relative_source = markdown_file.relative_to(ROOT)
                errors.append(
                    f"{relative_source}: broken local link '{target_token}' "
                    f"(expected {destination.relative_to(ROOT) if destination.is_relative_to(ROOT) else destination})"
                )

    return errors


def check_required_files() -> list[str]:
    required = [
        "README.md",
        "AGENTS.md",
        "index.html",
        "design/vorava-theme.css",
        "docs/VORAVA_THEME_BIBLE.md",
        "docs/VORAVA_WORLD_IDENTITY.md",
        "docs/GAMEPLAY_DECISION_LOG.md",
        "docs/GAMEPLAY_SPEC.md",
        "docs/BUILD_ROADMAP.md",
        "docs/MODE_PORTFOLIO_CANDIDATES.md",
        "research/README.md",
        "research/EVIDENCE_LEDGER.md",
        "research/ENGINEERING_RESEARCH.md",
        "research/GAME_MODES_AND_THEME_RESEARCH.md",
        "research/MASTER_GAME_DESIGN_DOSSIER.md",
        "research/ORIGINAL_GAME_DESIGN_DEEP_RESEARCH.md",
        "research/FRONTIER_PACT_RESEARCH_BLUEPRINT.md",
        "playtesting/README.md",
        "playtesting/SESSION_TEMPLATE.md",
    ]
    return [f"required file missing: {path}" for path in required if not (ROOT / path).is_file()]


def check_prototype() -> list[str]:
    errors: list[str] = []
    html_path = ROOT / "index.html"

    if not html_path.is_file():
        return ["prototype file missing: index.html"]

    source = html_path.read_text(encoding="utf-8")
    if not re.search(r"<!doctype\s+html", source, flags=re.IGNORECASE):
        errors.append("index.html is missing an HTML5 doctype")

    parser = PrototypeParser()
    try:
        parser.feed(source)
        parser.close()
    except Exception as exc:  # HTMLParser errors should be reported, not hidden.
        errors.append(f"index.html could not be parsed: {exc}")
        return errors

    if not parser.has_title:
        errors.append("index.html is missing a <title> element")
    if not parser.has_viewport:
        errors.append("index.html is missing a viewport meta tag")
    if parser.duplicate_ids:
        errors.append(
            "index.html has duplicate IDs: " + ", ".join(sorted(parser.duplicate_ids))
        )

    return errors


def main() -> int:
    errors = []
    errors.extend(check_required_files())
    errors.extend(check_markdown_links())
    errors.extend(check_prototype())

    if errors:
        print("Repository validation failed:")
        for error in errors:
            print(f" - {error}")
        return 1

    print("Repository validation passed.")
    print(" - Required project and research files are present.")
    print(" - Relative Markdown links resolve.")
    print(" - Prototype has required metadata and unique element IDs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
