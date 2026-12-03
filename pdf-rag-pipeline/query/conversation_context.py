"""Pure helpers for carrying an earlier chat into the next RAG turn."""

from __future__ import annotations

from typing import Optional


def history_pairs(history: Optional[list]) -> list[tuple[str, str]]:
    pairs: list[tuple[str, str]] = []
    for item in history or []:
        if isinstance(item, dict):
            role = str(item.get("Role") or item.get("role") or "").strip().lower()
            content = str(item.get("Content") or item.get("content") or "").strip()
        else:
            role = str(getattr(item, "role", "")).strip().lower()
            content = str(getattr(item, "content", "")).strip()
        if content:
            pairs.append((role or "user", content))
    return pairs


def build_effective_question(user_query: str, history: Optional[list]) -> str:
    latest = str(user_query or "").strip()
    if not history:
        return latest
    turns = history_pairs(history)[-6:]
    if not turns:
        return latest
    user_turns = [content for role, content in turns if role in {"user", "patient"}]
    assistant_turns = [content for role, content in turns if role not in {"user", "patient"}]
    bits: list[str] = []
    if user_turns:
        bits.append(" ".join(user_turns[-3:]))
    if assistant_turns:
        last_assistant = " ".join(assistant_turns[-1].split())
        if len(last_assistant) > 400:
            last_assistant = last_assistant[:399].rstrip() + "…"
        if last_assistant:
            bits.append(last_assistant)
    bits.append(latest)
    return " ".join(bit for bit in bits if bit).strip()


def format_prior_dialogue(history: Optional[list]) -> str:
    """Bounded earlier turns for the generation prompt. Empty on the first message."""
    lines: list[str] = []
    for role, content in history_pairs(history)[-6:]:
        label = "User" if role in {"user", "patient"} else "Assistant"
        text = str(content).strip()
        if len(text) > 700:
            text = text[:699].rstrip() + "…"
        if text:
            lines.append(f"{label}: {text}")
    return "\n".join(lines)
