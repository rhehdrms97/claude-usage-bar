# claude-usage-bar

Claude Code 입력창 위에 사용량을 한 줄로 보여주는 플러그인입니다 (플러그인 이름: `usage-bar`).

- 컨텍스트: 현재 대화가 컨텍스트 창을 얼마나 채웠는지
- 5시간 / 주간: 구독 사용 한도를 얼마나 썼는지
- 색: 60% 미만 초록, 60~85% 노랑, 85% 이상 빨강

## 설치

### Windows (자동 업데이트까지 한 번에)

PowerShell에서 한 줄만 실행하면 됩니다. Claude Code 설치, 마켓플레이스 추가, 플러그인 설치, 자동 업데이트 켜기를 모두 합니다.

```
irm https://raw.githubusercontent.com/rhehdrms97/claude-usage-bar/main/install.ps1 | iex
```

끝나면 Claude 앱을 트레이 아이콘에서 완전히 종료(Quit)했다가 다시 여세요.

### 직접 설치

```
claude plugin marketplace add rhehdrms97/claude-usage-bar
claude plugin install usage-bar@rhehdrms97-claude-mods
```

직접 설치하면 자동 업데이트는 꺼져 있습니다. 켜려면 Claude Code에서 `/plugin` → Marketplaces → `rhehdrms97-claude-mods` → Enable auto-update를 고르거나, `~/.claude/settings.json`의 마켓플레이스 항목에 `"autoUpdate": true`를 넣으세요.

```json
"extraKnownMarketplaces": {
  "rhehdrms97-claude-mods": {
    "source": { "source": "github", "repo": "rhehdrms97/claude-usage-bar" },
    "autoUpdate": true
  }
}
```

## 자동 업데이트

자동 업데이트가 켜져 있으면 Claude Code가 시작할 때 이 저장소를 확인하고 새 버전을 받습니다. 적용하려면 한 번 더 다시 시작해야 할 수 있습니다.

수정을 배포할 때는 `.claude-plugin/plugin.json`의 `version`을 꼭 올리세요 (예: `0.1.0` → `0.1.1`). 버전이 같으면 새 버전으로 인식하지 않습니다.
