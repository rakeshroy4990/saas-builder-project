from query.conversation_context import build_effective_question, format_prior_dialogue
from query.llm_service import _build_stream_plain_prompt


def test_follow_up_prompt_keeps_earlier_thread():
    history = [
        {"Role": "user", "Content": "A toddler with a barking cough"},
        {"Role": "assistant", "Content": "This pattern fits croup."},
    ]
    dialogue = format_prior_dialogue(history)
    prompt = _build_stream_plain_prompt(
        "Which investigations confirm this?",
        [{"source_file": "peds.pdf", "page_num": 3, "text": "Croup is a viral laryngotracheitis."}],
        "expert",
        dialogue,
    )
    assert "PRIOR CONVERSATION" in prompt
    assert "barking cough" in prompt
    assert "fits croup" in prompt
    assert "Which investigations confirm this?" in prompt


def test_first_turn_prompt_has_no_prior_conversation():
    prompt = _build_stream_plain_prompt(
        "What is croup?",
        [{"source_file": "peds.pdf", "page_num": 3, "text": "Croup."}],
        "expert",
        "",
    )
    assert "PRIOR CONVERSATION" not in prompt


def test_retrieval_question_includes_the_previous_answer():
    history = [
        {"Role": "user", "Content": "barking cough"},
        {"Role": "assistant", "Content": "croup steeple sign"},
    ]
    effective = build_effective_question("which investigations", history)
    assert "barking cough" in effective
    assert "steeple sign" in effective
    assert effective.endswith("which investigations")
