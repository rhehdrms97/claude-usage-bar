# claude-usage-bar 작업 규칙

이 저장소는 Claude Code 플러그인 `usage-bar`입니다 (마켓플레이스: `rhehdrms97-claude-mods`).
입력창 위에 컨텍스트 / 5시간 / 주간 사용량 막대를 보여 줍니다. 서버나 데이터베이스는 쓰지 않습니다.

## 세션 역할

- **클라우드 세션 (이 저장소를 연 세션):** 플러그인 수정과 기능 추가만 합니다.
- **설치와 업데이트:** 사용자가 자기 컴퓨터의 로컬 세션에서 직접 합니다. 클라우드 세션에서는 설치 방법을 길게 안내하지 않습니다.
- 사용자는 Windows의 Claude 데스크톱 앱을 씁니다. 설치·사용 관련 안내가 필요하면 데스크톱 앱 기준으로 합니다.
- 답변은 한국어로 합니다.

## 수정할 때 순서

1. 코드를 고칩니다.
2. `claude plugin validate .`를 실행해 통과하는지 확인합니다. 아래 두 경고는 의도된 것이니 무시합니다.
   - 아이콘이 없다는 경고(ICON_MISSING)
   - `CLAUDE.md at the plugin root is not loaded as project context`: 이 파일은 저장소에서 작업하는 세션용이고, 플러그인 사용자에게 전달할 내용이 아닙니다. skill로 옮기지 마세요.
3. `.claude-plugin/plugin.json`의 `version`을 올립니다. 버전이 그대로면 자동 업데이트가 새 버전으로 인식하지 않습니다.
   - 버그 수정: `0.1.1` → `0.1.2`
   - 기능 추가: `0.1.x` → `0.2.0`
4. 커밋하고 `main` 브랜치에 푸시합니다.
5. 사용자에게 바뀐 내용, 새 버전 번호, 커밋 해시를 알려 줍니다. 로컬에서는 Claude를 다시 시작하면 자동 업데이트로 반영됩니다.

## 파일 구성

- `.claude-plugin/plugin.json` — 플러그인 정보와 버전
- `.claude-plugin/marketplace.json` — 마켓플레이스 정보
- `hooks/hooks.json` — 불러올 모듈 목록 (`./register.tsx`)
- `hooks/register.tsx` — 실제 동작 (사용량 읽기, 입력창 위 막대 그리기)
- `types/index.d.ts` — 저장하는 상태(`usage-bar.usage`)의 타입
- `install.ps1` — Windows용 설치 스크립트 (설치 + 마켓플레이스 자동 업데이트 켜기)
- `README.md` — 사용자용 설명

## 참고

- `hooks/register.tsx`의 `ui.render`(AbovePrompt)는 다른 플러그인 내용을 이어 붙이지 않고 그 자리를 자기 막대로 채웁니다. 입력창 위에 표시하는 다른 플러그인과 같이 쓰면 하나만 보일 수 있습니다.
- 막대 색: 60% 미만 초록(success), 60~85% 노랑(warning), 85% 이상 빨강(error).
- 5시간 / 주간 값은 구독 계정으로 로그인했을 때만 나옵니다. 값이 없으면 `—`로 표시합니다.
