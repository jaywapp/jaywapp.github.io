# 공개 항목 검증

| 작업 | orchestrator | owner | model | effort | depends_on | parallel_group | files | verification | status |
|---|---|---|---|---|---|---|---|---|---|
| 도구 설명 검토 | Codex | Codex | GPT-6 | low | - | A | 공개 README 및 릴리스 | 기능과 공개 범위 확인 | done |
| 링크 및 기여 검토 | Codex | Codex | GPT-6 | low | - | A | 서비스 주소 및 공개 커밋 | 도메인, 포크 및 기여 확인 | done |
| 목록 반영 | Codex | Codex | GPT-6 | medium | A | B | src/data/home.ts | 한영 순서, 기존 항목, 중복, 링크 검사 | done |

공개 근거는 독립적으로 확인한다. 같은 데이터가 홈과 이력서에 쓰이므로 두 언어를 한 번에 수정하고 검증한다.
