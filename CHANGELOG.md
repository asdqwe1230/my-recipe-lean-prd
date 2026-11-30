# CHANGELOG

## 2026-11-30 — My Recipe Lean PRD 및 BML Cycle 1

### Added
- My Recipe 프로젝트의 Lean PRD 문서 12개 작성
- Lean PRD Agent Skill 및 BML 작성 지침 보완
- PRD 사용자 정의 검증 규칙 2개 추가
- PRD 자동 검증 스크립트 `scripts/validate_prd.py` 구성
- PRD 검증 결과 `docs/prd/VALIDATION.txt` 생성
- My Recipe 웹사이트 MVP 구현
- 레시피 목록, 검색, 상세 보기, 즐겨찾기 기능 구현
- localStorage 기반 사용자 행동 이벤트 기록 기능 구현
- BML Cycle 1 실험 계획 및 가상 사용자 피드백 작성
- 실험 결과 요약 및 의사결정 기록 작성
- 프로젝트 회고 문서 `RETROSPECTIVE.md` 작성

### Changed
- SKILL.md를 500줄 이하로 정리
- BML Generate 및 Cycle 실행 규칙 보완
- 이벤트 이름과 FTE 항목을 자동 검증하도록 validator 개선
- MVP 기술 구조를 HTML, CSS, JavaScript 기반으로 구성

### Validation
- PRD 자동 검증: FAIL 0, WARN 0
- 개발자 기능 테스트: 주요 기능 정상 작동 확인
- 이벤트 기록: 4종 이벤트 저장 확인

### Limitations
- Claude Code에서 Skill을 직접 호출하지 않고 ChatGPT를 활용함
- Cycle 1은 실제 사용자가 아닌 가상 사용자 시뮬레이션으로 진행함
- 실제 사용자 검증과 시장 적합성은 아직 확인되지 않음
