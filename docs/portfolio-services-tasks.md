# 홈 프로젝트 목록 점검

| 작업 | orchestrator | owner | model | effort | depends_on | parallel_group | files | verification | status |
|---|---|---|---|---|---|---|---|---|---|
| 공개 설명 대조 | Codex | Codex | GPT-6 | low | - | A | kleague-transfers 공개 문서 | 구단·보도 구분 확인 | done |
| 공개 링크 확인 | Codex | Codex | GPT-6 | low | - | A | 홈 데이터 | 수원삼성 이적 상세와 축의함 추천 금액 확인 | done |
| 두 언어 항목 추가 | Codex | Codex | GPT-6 | medium | A | B | src/data/home.ts | 위치, 링크, 중복 검사 | done |

설명과 링크를 독립적으로 대조한 뒤 같은 목록에 한 번만 추가한다. 최종 빌드와 배포 결과는 GitHub Actions에 남긴다.
