# My Recipe — BML 기반 Lean PRD Skill 구축

**과제 5. BML 기반 Lean PRD Skill 구축**

나만의 레시피 공유 플랫폼인 My Recipe를 주제로 Lean PRD를 작성하고, BML(Build-Measure-Learn) 사이클을 적용한 프로젝트입니다.

## 1. 프로젝트 소개

My Recipe는 사용자가 보유한 식재료를 바탕으로 요리를 검색하고, 원하는 레시피를 즐겨찾기에 저장할 수 있는 레시피 플랫폼입니다.

이번 프로젝트에서는 아이디어를 구체적인 제품 요구사항으로 정리하고, MVP를 구현한 뒤 가상 사용자 시뮬레이션을 통해 초기 가설을 검토했습니다.

## 2. 주요 기능

- 레시피 목록 조회
- 요리명 및 보유 재료 검색
- 레시피 상세 정보 확인
- 즐겨찾기 등록 및 관리
- LocalStorage 기반 사용자 행동 이벤트 기록

## 3. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| 데이터 저장 | LocalStorage |
| 문서 작성 | Markdown |
| 자동 검증 | Python |
| 버전 관리 | Git, GitHub |
| 자동화 | GitHub Actions |

## 4. 프로젝트 구성

- `.claude/skills/lean-prd/`: Lean PRD Agent Skill 및 템플릿, 참고 자료
- `docs/prd/`: 제품 기획 및 PRD 문서 12개
- `docs/skill-session.md`: Skill 제작 및 실행 과정 기록
- `app/`: My Recipe 웹 애플리케이션
- `experiments/cycle-1/`: BML Cycle 1 실험 자료
- `scripts/validate_prd.py`: PRD 자동 검증 스크립트
- `RETROSPECTIVE.md`: 프로젝트 회고
- `CHANGELOG.md`: 변경 이력

## 5. PRD 자동 검증

다음 명령어로 PRD 문서의 구조와 사용자 정의 규칙을 검증할 수 있습니다.

```powershell
python -X utf8 scripts/validate_prd.py docs/prd --strict
```

최종 검증 결과:

- FAIL: 0
- WARN: 0
- OK: 13

## 6. BML 실험 결과

Cycle 1에서는 가상 사용자 5명의 피드백을 시뮬레이션하여 초기 가설을 검토했습니다.

- 재료 검색 어려움 경험률: 80%
- 검색 완료율: 80%
- 즐겨찾기 사용률: 60%
- 초기 판단: Persevere

※ 위 수치는 실제 사용자 조사 결과가 아닌 가상 사용자 시뮬레이션 데이터입니다. 실제 시장 검증을 의미하지 않습니다.

## 7. 프로젝트 진행상의 한계

- Claude Code에서 Skill을 직접 호출하지 않고 ChatGPT와 VS Code를 활용해 제작 및 검토했습니다.
- BML Cycle 1은 실제 사용자 테스트가 아닌 가상 사용자 시뮬레이션으로 진행했습니다.
- 실제 사용자 피드백을 통한 가설 검증은 향후 진행할 과제입니다.

## 8. 실행 방법

프로젝트를 내려받은 후 `app/index.html`을 브라우저에서 열거나 VS Code의 Live Server를 이용해 실행할 수 있습니다.

---

**프로젝트:** My Recipe  
**과제:** Week 18 - 과제 5. BML 기반 Lean PRD Skill 구축