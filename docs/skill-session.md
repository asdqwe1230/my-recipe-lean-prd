# Skill 작업 세션 기록

## 1. 작업 개요

- 프로젝트: My Recipe (나만의 레시피 공유 플랫폼)
- 작업 목적: BML 기반 Lean PRD Skill을 활용한 제품 요구사항 문서 작성
- 사용 도구: ChatGPT, Visual Studio Code, Python
- 작업 방식: Claude Code를 사용하지 못해 ChatGPT와 VS Code를 활용한 대체 작업으로 진행
- 프로젝트 형태: HTML, CSS, JavaScript 기반 웹 MVP

> 참고: 과제 명세에서 요구하는 Claude Code의 실제 Skill 호출은 수행하지 않았다. 아래 내용은 ChatGPT와 VS Code를 활용해 진행한 실제 작업 과정이다.

## 2. 사용한 주요 프롬프트

### 프롬프트 1. 프로젝트 아이디어 정리

"나만의 레시피 공유 플랫폼을 주제로 Lean PRD를 작성하자. 요리명, 재료, 조리시간, 조리 단계, 완성 사진을 중심으로 서비스를 구성하고 싶다."

### 프롬프트 2. MVP 범위 설정

"2주 안에 구현할 수 있도록 MVP 범위를 줄여 줘. 레시피 목록과 상세 조회, 요리명 및 재료 검색, 즐겨찾기를 핵심 기능으로 설정하고 서버와 데이터베이스는 초기 범위에서 제외하자."

### 프롬프트 3. 가설과 지표 작성

"사용자가 보유한 재료에 맞는 레시피를 찾기 어렵다는 문제를 중심으로 가설을 설정하고, 각 가설을 측정할 수 있는 정량 지표와 이벤트를 연결해 줘."

### 프롬프트 4. 검증 규칙 개선

"PRD 문서의 가설, 지표, MVP 범위, 마일스톤, Pivot 조건이 서로 연결되는지 검사할 수 있도록 Python validator를 보완하자."

## 3. 작업 중 주요 질문과 결정

| 질문 및 검토 내용 | 결정 |
|---|---|
| 서비스의 핵심 문제는 무엇인가? | 보유 재료에 맞는 레시피를 찾기 어렵다는 문제 |
| 초기 MVP에서 무엇을 구현할 것인가? | 목록, 상세 조회, 검색, 즐겨찾기 |
| 서버와 데이터베이스가 필요한가? | 초기 검증 단계에서는 사용하지 않음 |
| 데이터는 어떻게 저장할 것인가? | 샘플 데이터와 브라우저 localStorage |
| 성공 여부를 어떻게 판단할 것인가? | 검색 완료율, 즐겨찾기 사용률 등 정량 지표와 사용자 의견 |
| 문서 간 연결은 어떻게 검사할 것인가? | Python validator와 사용자 정의 검사 규칙 |

## 4. 문서 생성 및 검토 결과

다음 12개 PRD 문서를 작성했다.

- 00-overview.md
- 01-problem-and-hypotheses.md
- 02-target-customer.md
- 03-solution-and-mvp.md
- 04-requirements.md
- 05-metrics.md
- 06-experiment-plan.md
- 07-team.md
- 08-tech-stack.md
- 09-milestones.md
- 10-risks-and-pivot.md
- 11-bml-log.md

초기 검토 과정에서 마일스톤의 검증 가설과 종료 조건이 명확하지 않은 부분, Pivot 조건의 수치 기준이 부족한 부분이 발견되어 문서를 수정했다.

또한 기술 선택의 근거를 명확하게 남기기 위해 ADR-001을 추가했다.

## 5. 자동 검증 결과

Python validator에 다음 사용자 정의 규칙을 추가했다.

1. 04-requirements.md와 05-metrics.md의 이벤트 이름 일치 여부
2. 07-team.md의 모든 역할에 FTE 숫자가 입력되었는지 여부

최종 검증 결과:

- FAIL: 0
- WARN: 0
- OK: 13
- 결과: 통과

검증 결과는 `docs/prd/VALIDATION.txt`에 저장했다.

## 6. 한계와 개선 계획

이번 작업은 Claude Code에서 Skill을 직접 호출한 것이 아니라 ChatGPT와 VS Code를 이용한 대체 작업이다. 따라서 실제 Claude Code Skill 실행 및 호출 기록은 포함하지 않았다.

또한 PRD의 초기 가설은 실제 사용자 조사를 통해 검증된 결과가 아니다. 다음 단계에서는 MVP를 구현하고 실제 사용자 테스트를 진행하여 정량 지표와 정성 의견을 수집할 계획이다.