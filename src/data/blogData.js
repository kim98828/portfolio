// ============================================
// Blog Card Data — Problem-Solving Cards
// ============================================

// ── 카테고리 분류 (태그 → 상위 카테고리, 단일 소스) ──
// 새 카드는 tag 만 맞으면 자동으로 해당 카테고리 섹션에 꽂힌다.
// 어떤 카테고리에도 안 잡히는 tag 는 '기타'로 폴백(카드가 사라지지 않게).
// 순서 = 화면 노출 순서.
// accent = 섹션 강조색(--cat-accent), icon = ui.js 아이콘 사전 키.
// cards = 영역에 속한 카드와 노출 순서. 앞 3장이 대표 카드(그림 중심), 나머지는 '더 보기'.
// 카드를 새로 쓰면 여기에도 id 를 넣는다 (npm run verify 가 빠진 카드를 잡는다). 영역 도식 = images/area-<id>.webp
export const blogCategories = [
    { id: 'graphics', name: '그래픽스 · 엔진', accent: '#8b5cf6', cards: [
        'substrate-toon-bsdf', 'engine-58-port', 'blueprint-to-cpp-translator',
        'featured-toon-buffer', 'featured-viewport-compositing', 'toon-shading', 'custom-gbuffer', 'fov-outline', 'face-sdf',
        'smooth-normal', 'engine-outline', 'phantom-gi', 'character-exposure', 'optimization',
        'notion-cvm', 'notion-rt-shadow', 'notion-mrt-limit', 'engine-57-port', 'toon-light-params',
        'toon-shadow-blur', 'toonactor-pivot', 'lookdev', 'xroom-composure', 'engine-fork',
        'character-parts', 'buoyancy', 'arm-collision', 'material-chain',
        'prop-variation-csv', 'bp-architecture',
    ] },
    { id: 'live', name: '라이브 방송', accent: '#6366f1', cards: [
        'live-system-handover', 'broadcast-role-split', 'live-overlay',
        'featured-hardware-integration', 'broadcast-4ch', 'osc-control', 'xroom-ndi', 'xroom-ndi-audio',
        'xroom-ffmpeg', 'notion-timecode', 'notion-osc', 'live-interaction', 'broadcast-ready',
        'cuesheet-notion', 'streamdeck-plugin', 'mosaic-ndi', 'output-profile', 'preview-bus-switching',
        'watchdog-crash-loop', 'button-action-library', 'paraguay-delivery', 'gamemode', 'xroom-mediaplane',
    ] },
    { id: 'cinematic', name: '시네마틱', accent: '#f59e0b', cards: [
        'render-hub-direct', 'render-verify-states', 'cut-first-frame',
        'vcam-arkit', 'camera-system', 'task-state-machine',
    ] },
    { id: 'mocap', name: '모션캡처', accent: '#ec4899', cards: [
        'tracking-guard', 'multi-livelink', 'prop-grip-node',
        'dcc-retarget-sop', 'arkit-remap', 'tiptoe-fix', 'axis-remap', 'notion-foot-fix', 'dcc-plugins',
        'bci-unreal', 'azure-kinect-lidar',
    ] },
    { id: 'pipeline', name: '제작 파이프라인', accent: '#06b6d4', cards: [
        'asset-lifecycle', 'asset-validation-gate', 'asset-identity-split',
        'role-pipeline', 'sop-resolve-tracking', 'engine-reconcile', 'automation-notify-ops', 'tasks-board-sync',
        'asset-validation', 'notify-fatigue-redesign', 'pipeline-orchestration', 'notion-python-pipeline', 'ai-authoring-pipeline',
        'ai-workflow', 'appsscript-actionlist', 'svn-git-overlay', 'chat-calendar-bot',
    ] },
    { id: 'frontend', name: '프론트엔드 · 프로덕트', accent: '#10b981', cards: [
        'notion-dashboard', 'electron-launcher', 'studio-xam-webrtc',
        'xroom-ppt', 'xroomlite-iteration', 'webgl-photobooth', 'xroom-design-system', 'opencv-photobooth',
        'threejs-homepage', 'xroom-architecture', 'unity-porting-lessons', 'smart-factory', 'xr-education',
    ] },
    { id: 'infra', name: '인프라', accent: '#22d3ee', cards: [
        'canonical-db-cutover', 'render-share-asymmetric-route', 'notion-docker-nas',
        'filesystem-db', 'xroom-saveload', 'xroom-multiplayer',
    ] },
    { id: 'devops', name: '데브옵스 · AI 운영', accent: '#fbbf24', cards: [
        'release-artifact-parity', 'mcp-toolset', 'claude-harness',
        'delta-prebuilt', 'automation-dry-deploy', 'knowledge-harness', 'handoff-system', 'docs-link-graph', 'notion-prebuilt-100gb',
        'xroom-event-branch', 'xroom-launcher', 'xroom-patch', 'xroom-3ch-deploy', 'steam-gs-launch',
    ] },
    { id: 'security', name: '보안', accent: '#f87171', cards: [
        'conf-safe-write', 'role-aware-harness', 'rbac-dashboard',
        'xroom-jwt',
    ] },
];

// 그래프에서 대표 카드 27장에 붙는 짧은 이름
export const blogShortNames = {
    'blueprint-to-cpp-translator': 'BP를 C++로',
    'engine-58-port': 'UE 5.8 이식',
    'substrate-toon-bsdf': '툰 셰이딩 공존',
    'live-system-handover': '라이브 시스템 인계',
    'broadcast-role-split': '4K 송출 PC 분리',
    'live-overlay': '스마트폰 자막',
    'render-hub-direct': '렌더 직통 전송',
    'render-verify-states': '렌더 자동 검증',
    'cut-first-frame': '컷 첫 프레임',
    'tracking-guard': '트래킹 유실 감시',
    'multi-livelink': '5인 몸·얼굴 동기화',
    'prop-grip-node': '소품 쥐기',
    'asset-lifecycle': '요청부터 컨펌까지',
    'asset-validation-gate': '규칙 위반 검사',
    'asset-identity-split': '이름과 코드 분리',
    'notion-dashboard': '웹 대시보드',
    'electron-launcher': '자동 업데이트 런처',
    'studio-xam-webrtc': '3D 화상 회의',
    'canonical-db-cutover': 'DB 단계 이전',
    'render-share-asymmetric-route': '연결 경로 복구',
    'notion-docker-nas': '사내 팀 서버',
    'release-artifact-parity': '동일 배포 묶음',
    'mcp-toolset': '규칙을 아는 AI 툴',
    'claude-harness': 'AI 가드레일',
    'conf-safe-write': '안전한 계정 등록',
    'role-aware-harness': '역할별 AI 권한',
    'rbac-dashboard': '역할별 실행 권한',
};

// 영역을 넘나드는 연결 [카드, 카드, 이유]. 카드 본문에 같은 시스템이 적혀 있는 것만 넣는다 (추측 금지).
export const blogLinks = [
    ['render-hub-direct', 'render-share-asymmetric-route', '같은 렌더 PC 프로그램이 담당'],
    ['render-verify-states', 'handoff-system', '렌더 리뷰 화면을 인계 문서로 이어받음'],
    ['vcam-arkit', 'multi-livelink', '아이폰 신호를 같은 방식으로 받음'],
    ['camera-system', 'broadcast-role-split', '추적 카메라를 두 PC에서 맞춤'],
    ['cut-first-frame', 'broadcast-role-split', '송출 화면의 컷 순서를 맞춤'],
    ['camera-system', 'broadcast-4ch', '같은 카메라들이 방송 채널로 나감'],
    ['camera-system', 'gamemode', '공연 진행이 카메라를 함께 관리'],
    ['multi-livelink', 'notion-timecode', '모캡과 영상의 시간을 맞춤'],
    ['multi-livelink', 'live-interaction', '모캡 동작으로 생방송 게임을 조작'],
    ['tracking-guard', 'live-system-handover', '같은 라이브 시스템의 안전장치'],
    ['live-overlay', 'notion-docker-nas', '같은 사내 서버에서 운영'],
    ['optimization', 'broadcast-4ch', '여러 채널 송출까지 포함한 성능 예산'],
    ['asset-lifecycle', 'canonical-db-cutover', '작업목록과 요청 폼을 새 DB로 이전'],
    ['tasks-board-sync', 'canonical-db-cutover', '같은 작업목록이 원본'],
    ['engine-reconcile', 'canonical-db-cutover', '에셋 목록도 같은 순서로 이전'],
    ['asset-identity-split', 'filesystem-db', '에셋 폴더 이름과 구조 규칙'],
    ['asset-validation-gate', 'automation-dry-deploy', '위반 판정 규칙을 한 곳에서 관리'],
    ['engine-reconcile', 'automation-dry-deploy', '대조 규칙을 한 곳에서 관리'],
    ['role-pipeline', 'delta-prebuilt', '아티스트에게 미리 빌드한 엔진을 전달'],
    ['pipeline-orchestration', 'rbac-dashboard', '같은 설치 단계를 역할별로 허용'],
    ['role-pipeline', 'rbac-dashboard', '역할 구분을 실행 권한에 적용'],
    ['notion-dashboard', 'rbac-dashboard', '대시보드의 실행 권한'],
    ['conf-safe-write', 'notion-docker-nas', '팀 서버의 계정 등록'],
    ['role-aware-harness', 'claude-harness', '개발자용 AI 도구를 다른 직군으로 확장'],
    ['role-aware-harness', 'mcp-toolset', '엔진 안의 값을 AI로 확인'],
    ['engine-fork', 'claude-harness', '수정 표시가 없으면 저장을 차단'],
    ['substrate-toon-bsdf', 'mcp-toolset', '툰 재질 규칙을 AI 도구가 검사'],
    ['substrate-toon-bsdf', 'ai-authoring-pipeline', '털 재질을 같은 툰 위에서 제작'],
    ['notion-cvm', 'dcc-plugins', '엔진과 같은 색으로 미리 보기'],
    ['dcc-plugins', 'asset-validation', '이름과 규격 규칙을 검사'],
    ['ai-workflow', 'notion-docker-nas', '사내 서버 컨테이너에서 실행'],
    ['electron-launcher', 'xroom-launcher', '같은 런처의 빌드와 배포'],
    ['electron-launcher', 'xroom-3ch-deploy', '런처를 배포 채널 하나로 통합'],
    ['xroom-jwt', 'xroom-patch', '인증된 업데이트만 허용'],
    ['xroom-composure', 'xroom-saveload', '합성 설정의 저장과 복원'],
    ['xroom-ppt', 'xroom-saveload', '발표 슬롯의 저장과 복원'],
    ['xroom-mediaplane', 'xroom-saveload', '영상 화면의 저장과 복원'],
];

export const blogData = [
    // ── Featured 3 ──
    {
        id: 'featured-toon-buffer',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: '그림자를 부위별로 켜고 끄는 툰 버퍼 설계',
        problem: '머리카락 그림자가 얼굴에 떨어져도 아티스트가 조절할 방법이 없었다.',
        solution: '그림자 채널을 얼굴·몸·머리로 나눈 전용 버퍼를 만들어 조절 권한을 아티스트에게 넘겼다. 이후 보조광 기능이 역할을 대신해 5.8에서 걷어냈다.',
        image: 'card-toon-buffer'
    },
    {
        id: 'featured-viewport-compositing',
        domains: ['engine', 'ta'],
        tag: 'Compositing',
        title: 'XROOM — 3D→2D 좌표 변환으로 화질 저하 없는 실시간 컴포지팅',
        problem: 'Viewport에서 전경·XR·후경을 레이어별로 분리 렌더링해야 했다. 3D Plane에 미디어 텍스처를 매핑하면 리샘플링으로 인해 화질이 저하되는 문제가 있었다.',
        solution: 'Viewport 렌더링을 오버로드하여 전경·XR·후경 3개 레이어로 분리. 3D 공간의 Plane 위치를 2D 스크린 좌표로 변환(WorldToScreen)하여, 3D를 경유하지 않고 해당 위치에 직접 2D로 드로잉. 원본 해상도 그대로 출력되어 화질 저하가 완전히 사라졌고, 이 방식을 DNABLE 후경 렌더링에도 그대로 적용.',
        insight: '3D 엔진 안에서 "굳이 3D로 그릴 필요 없는 것"을 판별하는 눈이 중요하다. 좌표 변환 한 번으로 3D Plane의 GPU 비용과 화질 저하를 동시에 제거할 수 있다.',
        arch: `Viewport Compositing Pipeline
├── Layer Separation (Viewport Overload)
│   ├── Background Layer (후경 — 미디어/2D)
│   ├── XR Layer (가상 3D 씬)
│   └── Foreground Layer (전경 — 오버레이)
├── 3D → 2D Coordinate Transform
│   ├── Plane WorldPosition
│   ├── → ProjectWorldToScreen()
│   └── → DrawTexture at ScreenPos (원본 해상도)
├── Result
│   ├── XROOM: 전경/XR/후경 합성
│   └── DNABLE: 후경 연기·움직이는 배경 (동일 방식)
└── vs 3D Plane: 리샘플링 없음 → 화질 100% 보존`
    },
    {
        id: 'cut-first-frame',
        domains: ['engine', 'ta'],
        tag: 'Camera',
        title: '컷 순간 튀던 첫 프레임 잡기',
        problem: '카메라를 바꾼 직후 한 프레임이 이전 위치로 찍혔다.',
        solution: '캐릭터와 카메라 계산이 모두 끝난 뒤 화면을 뽑도록 순서를 고정했다. 대신 전환이 한 프레임 늦는 쪽을 택했다.',
        image: 'card-cut-frame'
    },
    {
        id: 'prop-grip-node',
        domains: ['engine', 'ta'],
        tag: 'Animation',
        title: '버튼 하나로 소품을 쥐는 캐릭터',
        problem: '모캡으로 움직이는 캐릭터가 소품을 쥐고 놓아야 했다.',
        solution: '손가락에만 쥐는 자세를 얹는 애니메이션 노드를 만들었다. 양손에 다른 소품을 들고 바꿔 쥘 수 있다.',
        image: 'card-prop-grip'
    },
    {
        id: 'live-system-handover',
        domains: ['engine', 'pipeline'],
        tag: 'Broadcast',
        title: '혼자 만든 라이브 시스템을 팀의 것으로 — 방송 시스템 인수인계',
        problem: '라이브 시스템을 사실상 혼자 만들어, 내가 없으면 방송을 고칠 수 없었다.',
        solution: '방송 코드를 플러그인으로 떼고, 게임 코드를 직접 부르던 103곳을 인터페이스로 바꿨다. 파일럿 20회와 라이브 11회를 진행한 뒤 팀에 맡겼다.',
        image: 'live-handover'
    },
    {
        id: 'broadcast-role-split',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: '채널을 늘리는 대신 PC 역할을 나누다 — 4K 단일 송출 전환',
        problem: 'PC를 둘로 나누자, 상태가 어긋나면 컷 순간 검은 화면이 나갈 수 있었다.',
        solution: '송출 PC는 4K 출력, 프리뷰 PC는 조작을 맡는다. 카메라는 위치뿐 아니라 계산에 쓰는 값까지 보내 두 PC의 구도를 맞춘다.',
        image: 'live-role-split'
    },
    {
        id: 'live-overlay',
        domains: ['frontend', 'backend'],
        tag: 'Broadcast',
        title: '스마트폰으로 바꾸는 생방송 자막 — 의존성 0개 실시간 오버레이',
        problem: '자막·점수를 바꾸려면 송출 중인 방송 PC를 직접 만져야 했다.',
        solution: '폰에서 입력하면 방송 화면에 바로 반영된다. 서버는 상태만 보관하고, 외부 패키지 없이 동작하며, NAS가 새 버전을 스스로 배포한다.',
        image: 'live-overlay'
    },
    {
        id: 'tracking-guard',
        domains: ['engine', 'ta'],
        tag: 'MoCap',
        title: '모캡이 끊겨도 방송 사고가 되지 않게 — 트래킹 유실 감시',
        problem: '모캡이 끊기면 캐릭터가 T포즈나 찌그러진 모습으로 생방송에 노출된다.',
        solution: '0.15초마다 여러 본을 확인해 유실이면 자동으로 숨기고, 복구되면 잠시 기다렸다 다시 보여 준다.',
        image: 'live-tracking-guard'
    },
    {
        id: 'featured-hardware-integration',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: '공통 — SDI·NDI·SRT·OSC·WebRTC·BCI 하드웨어 통합 아키텍처',
        problem: '프로젝트마다 요구되는 입출력 장비가 달랐다. Blackmagic DeckLink SDI, NDI, SRT, OSC, WebRTC, Emotiv EEG, Azure Kinect, LiDAR, Arduino 등 — 매번 새로운 하드웨어와 프로토콜을 연동해야 했다.',
        solution: '장비별 통신 프로토콜(SDI/NDI/SRT/OSC/WebRTC/시리얼)을 하나의 통합 I/O 레이어로 추상화. 각 장비는 플러그인으로 독립 연결되고, 라우팅 테이블로 입출력 경로를 런타임에 변경 가능. XROOM에서는 방송 송출, DNABLE에서는 모캡+방송, 별도 프로젝트에서는 뇌파(BCI)·깊이 센서까지 동일 구조로 연동.',
        insight: '하드웨어를 "직접 만져본 경험"은 스펙 시트로 대체할 수 없다. SDI의 Genlock, NDI의 디스커버리, OSC의 번들 타이밍, EEG의 노이즈 특성 — 각 프로토콜의 실전 특성을 체감해야 안정적인 통합 아키텍처가 나온다.',
        arch: `Unified Hardware I/O Architecture
├── Video I/O
│   ├── Blackmagic DeckLink (4ch SDI, Genlock)
│   ├── AJA (SDI alternative)
│   ├── NDI (LAN 프리뷰, 디스커버리)
│   ├── SRT (인터넷 스트리밍)
│   └── WebRTC (브라우저 실시간)
├── Control
│   ├── OSC (Stream Deck, 조명, 카메라)
│   ├── Arduino (물리 센서, 액추에이터)
│   └── Serial (결제 단말, 프린터)
├── Sensing
│   ├── Emotiv EEG → OpenViBE → OSC → UE5
│   ├── Azure Kinect (Body Tracking)
│   └── LiDAR (공간 감지)
└── Routing Table
    └── 런타임 입출력 경로 변경 가능`
    },
    // ── Rendering ──
    {
        id: 'toon-shading',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: '40단계에 걸쳐 구축한 네이티브 톤 셰이딩 모델',
        problem: 'UE5의 Deferred Shading은 PBR 전용. Post-Process로는 GBuffer에 커스텀 데이터를 기록할 수 없어 조명 모델 자체를 NPR로 전환하는 것이 불가능했다.',
        solution: '엔진 소스에 MSM_Toon(ID 13) 등록, 9번째 MRT인 GBufferT(SV_Target8)를 할당하여 Toon 전용 파라미터를 독립 저장. 당시에는 PBR 라이트 누적을 제거하고 커스텀 ToonLightPass로 대체했다. 이후 팀에서 이 패스를 걷어내고 표준 라이팅 경로 안의 툰 분기로 합쳤으며, 전용 버퍼도 UE 5.8 이식 때 없애고 모델 번호를 14로 옮겼다.',
        insight: '당시 GBufferT를 CustomData와 분리해 Toon 픽셀과 PBR 픽셀이 인접해도 서로의 라이팅 데이터를 오염시키지 않게 했다.',
        arch: `MSM_Toon (ID 13) Registration
├── GBufferT (SV_Target8) — 9th MRT, Toon-only parameters
├── ToonBxDF — 명암 2단계 + 스페큘러 하이라이트
├── ToonLightPass — PBR 라이트 누적을 대체 (이후 제거)
└── GT7 CVM Tonemapper — ICtCp chroma-preserving`
    },
    {
        id: 'custom-gbuffer',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: 'GBufferT — 9번째 MRT로 톤 전용 채널 완전 분리',
        problem: 'PBR 채널의 시멘틱으로는 톤 아트디렉션에 필요한 파라미터를 전달할 수 없었다. 초기에는 Clear Coat 채널 하이재킹으로 우회했으나, 그림자 분리·하이라이트 제어 등 요구가 늘며 채널이 부족해졌다.',
        solution: '엔진 소스에 9번째 MRT인 GBufferT(SV_Target8)를 할당하여 Toon 전용 파라미터를 독립 저장. CustomData와 완전 분리하여 NPR/PBR 픽셀 간 데이터 오염 방지. 그림자 채널을 개별 분리하여 아티스트가 각각 독립 제어할 수 있게 했다. 이 버퍼는 UE 5.8 이식 과정에서 없앴고, 지금은 툰 데이터를 엔진의 Substrate 버퍼에 담는다.',
        insight: 'Clear Coat 하이재킹은 빠른 프로토타이핑에 유효하지만, 요구가 늘던 당시에는 전용 버퍼를 할당하는 편이 채널 충돌 없이 확장하기 좋았다. 이후 엔진이 재질별로 데이터를 담는 구조를 갖추면서 추가 버퍼 없이 같은 분리를 유지하게 됐다.',
        arch: `GBufferT (SV_Target8) — 9th MRT
├── R — 그림자를 드리우는 채널 · 받는 채널
├── G — 툰 모델 종류 · 그림자 플래그
├── B — 얼굴 SDF 값
└── A — 머리카락 그림자 오프셋`
    },
    {
        id: 'fov-outline',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: '렌즈가 바뀌어도 같은 구도면 같은 아웃라인 두께',
        problem: 'Inverted Hull 아웃라인이 카메라 FOV 변경 시 두께가 급격히 변하여, 클로즈업과 와이드 샷에서 일관된 아트 퀄리티를 유지할 수 없었다.',
        solution: '처음에는 HLSL에서 보정 계수 1.0 / tanHalfFOV 를 곱했는데, 픽셀 환산식의 tanHalfFOV 와 상쇄되어 망원일수록 선이 두꺼워졌다. 그래서 카메라 깊이를 기준 렌즈(35mm)로 환산하는 방식으로 다시 고쳤다. 카메라 값은 엔진 내장 변수로 읽어 MPC 의존을 없앴다.',
        insight: '픽셀을 월드 길이로 바꾸는 식에 이미 tanHalfFOV 가 들어 있어, 보정 계수를 한 번 더 곱하면 오히려 렌즈에 따라 두께가 달라진다. 거리가 아니라 구도를 기준으로 삼아야 줌이 바뀌어도 선이 일정하다.',
        arch: `처음: 두께 × (1 / tanHalfFOV) → 망원일수록 두꺼워짐
수정: 카메라 깊이를 기준 렌즈(35mm)로 환산
    → 같은 구도면 같은 픽셀 두께
    → 최대 두께는 순수 픽셀 값으로 제한`
    },
    {
        id: 'face-sdf',
        domains: ['ta', 'engine'],
        tag: 'Rendering',
        title: 'SDF 기반 얼굴 그림자 — 아티스트가 그린 라이팅 응답',
        problem: '표준 NdotL 라이팅이 애니메 스타일 얼굴에 코, 광대뼈의 추한 그림자를 만들어 손그림 미학을 파괴. 조명 방향 변경 시 그림자가 급변하는 문제.',
        solution: 'Substance Painter에서 8~12 각도의 그림자 마스크 추출 → 커스텀 Python 도구로 SDF 텍스처 생성. 각 픽셀이 "이 각도에서 그림자 시작"을 인코딩하여, 런타임에 단일 텍스처 샘플로 부드러운 페이스 셰도우 구현.',
        insight: '기존 렌더링의 "이 픽셀이 그림자인가?"를 뒤집어, "어떤 각도에서 이 픽셀에 그림자가 도달하는가?"로 질문을 바꾸면 단일 룩업으로 프레임당 지오메트리 계산을 대체할 수 있다.',
        arch: `SP 마스크 추출 (8~12 angles)
    → 아티스트 보정 (Photoshop)
    → SDF 생성 (Python FaceShadowSDFGenerator)
    → 셰이더 적용 (초기: Anisotropy=-1 → SDF mode, 현재: 그림자 조절 전용 입력에 연결)`
    },
    {
        id: 'smooth-normal',
        domains: ['ta', 'engine'],
        tag: 'Rendering',
        title: '아웃라인이 찢어지지 않는 Smooth Normal UV 베이킹',
        problem: 'UV 분할, 스무딩 그룹 경계에서 버텍스 노멀이 갈라지며 Inverted Hull 아웃라인 셸이 틈이 벌어지는 현상.',
        solution: '에디터 도구가 같은 위치에 모인 면 노멀을 각도 가중 평균하여 UV2/UV3 채널에 탄젠트 공간 스무스 노멀 저장. 아웃라인 머티리얼은 옵션을 켜면 기본 노멀 대신 이 UV를 읽어 WPO 방향을 정한다. 공개 툰 엔진의 방식을 C++로 옮기고, 소스가 있는 모든 LOD와 모프 보존까지 처리했다.',
        insight: '아웃라인에 필요한 노멀은 라이팅용 노멀과 다르다 — UV 분할과 무관하게 기하학적으로 일치하는 모든 노멀의 평균이 필요하며, UV 채널 저장으로 런타임 비용 제로.',
        arch: null
    },
    {
        id: 'engine-outline',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: '엔진 20개 파일 수정 — 모든 메시에 네이티브 아웃라인',
        problem: '플러그인 레벨 아웃라인은 SkeletalMesh에만 작동하고 StaticMesh, InstancedMesh, HISM을 지원하지 않으며, LOD 거리 컬링과 Sequencer 연동도 불가능했다.',
        solution: 'UMeshComponent에 CustomOutlineMaterial을 1급 UPROPERTY로 추가. OverlayMaterial 인프라를 미러링하되 ReverseCulling만 반전하여, 모든 메시 타입이 아웃라인을 자동으로 얻도록 엔진 소스 20개 파일 수정.',
        insight: 'OverlayMaterial 인프라를 따라가면 메시 타입별 렌더 경로를 새로 만들지 않아도 된다 — 핵심 변경점은 컬링 방향 하나뿐. 거리 컬링은 처음에는 있었지만 엔진 버전을 올리며 빠졌고, 현재는 동작하지 않는다.',
        arch: null
    },
    {
        id: 'phantom-gi',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: '보이지 않는 메시로 Lumen GI를 제어하는 팬텀 라이트',
        problem: '무대 특정 영역에 간접광을 추가해야 하지만, 가시적 광원을 배치하면 아트 디렉션을 파괴. Lumen Emissive GI는 Lighting Channel을 무시하여 캐릭터 격리 불가.',
        solution: 'AFakeGIEmissiveLight — HiddenInGame + SetAffectIndirectLightingWhileHidden(true) 조합으로 보이지 않는 이미시브 메시가 Lumen GI에 기여. Kelvin→RGB 변환, 그라데이션 램프 지원.',
        insight: 'SetAffectIndirectLightingWhileHidden은 Lumen 전용 플래그로, 보이지 않는 메시가 간접 조명에만 기여하는 "팬텀 광원"을 만든다.',
        arch: null
    },
    {
        id: 'character-exposure',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: 'Custom Stencil로 캐릭터만 노출 보정',
        problem: '밝은 무대 조명에서 캐릭터가 상대적으로 어둡게 보이지만, 글로벌 노출 조정은 배경까지 영향. 캐릭터와 배경을 분리하여 노출 보정할 네이티브 메커니즘이 없었다.',
        solution: 'CharacterPartManagerComponent가 이미 기록하는 Custom Stencil(1~7: Body/Face/Hair/Top/Pants/Shoes/Accessory) 값을 Post Process Material에서 읽어 SceneColor에 ExposureScale 선택 적용.',
        insight: '파트 식별용으로 이미 존재하는 Custom Stencil을 노출 마스크로 재활용하면 추가 렌더 패스 없이 캐릭터별 노출 보정이 가능하다.',
        arch: null
    },
    {
        id: 'optimization',
        domains: ['engine', 'ta'],
        tag: 'Optimization',
        title: '5명의 톤 캐릭터를 60fps로 — 전체 예산 플레이북',
        problem: '톤 셰이딩 + Inverted Hull 아웃라인 + Lumen GI + VSM + 멀티 채널 SDI 캡처까지 적용한 5캐릭터를 60fps로 렌더링하려면 GPU/CPU 예산 관리가 필수적.',
        solution: 'BC7+BC5 텍스처 압축, ORM 패킹으로 샘플 수 감소. LOD 타겟 50K/25K/12K/5K. LOD1+에서 아웃라인/하이라이트 머티리얼 제거. Static Switch로 컴파일 타임 분기. Animation Budget 4ms.',
        insight: 'Static Switch Parameter는 쿡 타임에 분기를 완전히 제거하므로, 노멀맵 없는 머티리얼은 노멀맵 코드 경로의 GPU 비용이 말 그대로 제로다.',
        arch: null
    },
    // ── Broadcast ──
    {
        id: 'broadcast-4ch',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: '언리얼 에디터 안에서 4채널 SDI 라이브 방송 (초기 구성)',
        problem: '버추얼 아이돌 라이브에서 FreeCam/AngleCam/CharacterCam/Wide 4개 독립 피드를 60fps로 외부 스위처(ATEM)에 동시 출력해야 하나, UE 표준 SceneCapture에는 멀티 채널 SDI 코디네이터가 없다.',
        solution: 'ABroadcastOutputActor 코디네이터 — OutputChannelManager(4× SceneCapture 1080p), DeckLinkOutputManager(Blackmagic 4ch SDI), MultiViewPreviewManager(라운드로빈 저해상도 프리뷰), NDIOutputManager(네트워크 프리뷰).',
        insight: '에디터 멀티뷰 프리뷰가 4개 별도 캡처 대신 단일 SceneCapture를 라운드로빈(프레임당 2소스)으로 재사용하여 에디터 오버헤드 75% 절감. 이후 PC별 역할을 나누고 4K 단일 송출로 전환했다.',
        arch: `ABroadcastOutputActor (Coordinator)
├── UOutputChannelManager      # 4ch SceneCapture 1080p
├── UCameraSourceRegistry      # Free/Angle/Follow/Character auto-discover
├── UDeckLinkOutputManager     # Blackmagic 4ch SDI
├── UMultiViewPreviewManager   # Round-robin low-res editor preview
├── UPIPOverlayManager         # PIP widget overlay
└── UNDIOutputManager          # Network preview output`
    },
    {
        id: 'osc-control',
        domains: ['engine', 'ta'],
        tag: 'Broadcast',
        title: 'Stream Deck → 언리얼: OSC 카메라 전환 & 실시간 의상 교체',
        problem: '라이브 방송 중 디렉터가 4채널 SDI 카메라 소스를 물리 컨트롤러로 전환하고, 캐릭터 의상도 실시간으로 교체해야 했다.',
        solution: 'UOSCControlManager가 UDP 8000에서 OSC 수신. 프리뷰 패널의 표시 순서가 곧 OSC 인덱스. 의상 변경은 /studio/costume/[Code]/set으로 동적 에셋 탐색(DA_[Code]_Set_[Number]_*) 수행.',
        insight: '프리뷰 패널의 표시 순서를 OSC API의 인덱스로 그대로 사용하면 설정 파일이 필요 없다 — 디렉터가 화면에서 3번을 보고 OSC 3을 보내면 그냥 동작한다.',
        arch: null
    },
    // ── Camera ──
    {
        id: 'camera-system',
        domains: ['engine', 'ta'],
        tag: 'Camera',
        title: '설정 파일 없는 카메라 아키텍처 — 레벨에 놓으면 끝',
        problem: '라이브 공연에서 자유 카메라와 최대 9개 고정 앵글 + 캐릭터 추적 카메라를 빠르게 전환해야 하지만, 설정 파일 기반 프리셋 관리가 복잡했다.',
        solution: 'CameraActorManager가 레벨에 놓인 카메라를 자동으로 찾아 CameraID 번호 순서로 관리한다. ShotType 프리셋으로 원클릭 배치. 처음에는 자유 카메라(NumPad 0)와 NumPad 1-9 직접 전환을 썼지만, 오조작을 막기 위해 자유 카메라를 없애고 프리뷰에 올린 뒤 CUT으로 내보내는 방식으로 바꿨다.',
        insight: '레벨에 배치된 카메라 액터의 위치가 곧 설정이므로, 앵글 변경 시 설정 파일이 아닌 액터를 움직이면 된다.',
        arch: `레벨 배치 ──→ CameraActorBase (자동 등록 · 번호 정렬)
                ├─ AngleCameraActor (고정 앵글)
                ├─ FollowCameraActor (캐릭터 추적)
                └─ VCamCameraActor (가상 카메라)
물리 버튼 · 패드 · 좌우 화살표 ──→ 프리뷰에 올리기
CUT ──────────────────────────→ 송출`
    },
    // ── MoCap ──
    {
        id: 'multi-livelink',
        domains: ['engine', 'ta'],
        tag: 'MoCap',
        title: '5명의 몸과 얼굴, 신호 10개를 한 박자로',
        problem: '몸과 얼굴 신호가 도착하는 시간이 서로 달라 맞춰야 했다.',
        solution: '몸은 한 통로로 모으고, 3프레임을 모아 시간을 맞췄다.',
        image: 'card-livelink'
    },
    {
        id: 'arkit-remap',
        domains: ['ta', 'engine'],
        tag: 'MoCap',
        title: 'LiveLink 단계에서 캐릭터별 ARKit 리매핑',
        problem: '5명의 캐릭터가 서로 다른 얼굴 비율을 가지므로 동일한 ARKit 블렌드셰이프 값이 캐릭터마다 다르게 보임. AnimBP에서 리매핑하면 캐릭터별 로직이 중복.',
        solution: 'UARKitFacialPreProcessor(ULiveLinkFramePreProcessor 상속)를 각 캐릭터의 LiveLink Subject에 추가. 처음에는 데이터 에셋에 52개 블렌드셰이프별 Multiplier/Offset/Min/Max/Curve를 정의했고, 이후 블렌드셰이프마다 커브 한 줄을 두는 커브 테이블로 바꿨다.',
        insight: 'AnimBP가 아닌 LiveLink PreProcessor에서 리매핑하면 5개 캐릭터 AnimBP가 동일한 베이스 클래스를 공유하고, 캐릭터 개성은 캐릭터별 커브 테이블에만 존재한다.',
        arch: null
    },
    {
        id: 'tiptoe-fix',
        domains: ['ta', 'engine'],
        tag: 'MoCap',
        title: '모캡 까치발 수정 — 왜 펠비스가 아닌 메시를 움직였는가',
        problem: 'Vicon→MotionBuilder→LiveLink 파이프라인에서 퍼포머와 캐릭터의 체형 차이로 리타겟 후 까치발(발목 회전) 현상 발생.',
        solution: 'FootTiptoeFixComponent + AnimNode_FootTiptoeFix가 캐릭터별 높이 오프셋과 발/발가락 회전 보정값을 프레임마다 적용. DeadZone으로 모캡 노이즈 억제.',
        insight: '높이 보정을 Pelvis 본이 아닌 SkeletalMesh 컴포넌트 위치로 적용하면 "고무 다리" 아티팩트를 방지한다 — Pelvis 오프셋은 IK 캘리브레이션을 파괴하기 때문.',
        arch: null
    },
    {
        id: 'axis-remap',
        domains: ['ta', 'engine'],
        tag: 'MoCap',
        title: 'Y-Up 소품을 원컴포넌트로 수정하는 LiveLink 축 리매핑',
        problem: 'MotionBuilder/Maya의 Y-Up 좌표계에서 트래킹된 소품/카메라 리그가 UE5의 Z-Up에서 회전/미러 상태로 나타남.',
        solution: '처음에는 소품에 붙이는 컴포넌트가 DCC→UE 축 변환 프리셋을 제공했다. 이후 프리셋을 없애고, 신호 종류를 자동으로 구분해 위치·회전만 오는 소품 신호에는 보정값을 적용하는 방식으로 단순화했다. LiveLink Source 설정을 건드리지 않고 어떤 Prop Actor에든 추가 가능.',
        insight: '축 리매핑을 LiveLink Source나 PreProcessor가 아닌 ActorComponent로 만들면, 새 소품이 무대에 합류할 때 기존 설정을 건드리지 않고 빠르게 적용할 수 있다.',
        arch: null
    },
    // ── Animation ──
    {
        id: 'arm-collision',
        domains: ['engine', 'ta'],
        tag: 'Animation',
        title: 'Physics Asset으로 팔 관통 방지 — 래그돌 볼륨 재활용',
        problem: '마른 모캡 퍼포머의 "팔 내린 자세"가 리타겟 후 캐릭터 몸통을 관통. 물리 시뮬레이션은 비용이 너무 높음.',
        solution: 'AnimNode_ArmCollisionLimit가 Physics Asset의 Capsule/Sphere 볼륨을 읽어 위팔이 몸통 볼륨 안에 들어가면 쇄골을 돌려 팔 전체를 바깥으로 밀어냄. 아래팔과 손은 본 계층을 따라 함께 움직인다. 시험해 본 뒤 원하는 만큼 동작하지 않아 지금은 제거했다.',
        insight: '래그돌/물리용으로 이미 제작된 Physics Asset의 충돌 볼륨을 팔 관통 경계로 재활용하면 리거의 추가 작업을 줄일 수 있다고 봤다. 다만 실제로는 동작이 만족스럽지 않아 이 방식은 접었다.',
        arch: null
    },
    {
        id: 'buoyancy',
        domains: ['ta', 'engine'],
        tag: 'Animation',
        title: '순수 수학으로 만드는 유기적 플로팅 모션',
        problem: '소품/장식에 유기적 부유 모션이 필요하지만, 리지드 바디 물리는 비용이 높고 기계적인 움직임을 만든다.',
        solution: 'Sin+Cos 파형을 축별 주파수 비율로 조합(X: sin+cos@0.7, Z: sin+cos@1.3)하여 비주기적 패턴 생성. Warp 변조 + 4고조파 Perlin 노이즈. 월드 좌표가 랜덤 시드.',
        insight: '액터의 월드 좌표를 결정론적 노이즈 시드로 사용하면, 50개 동일 코인을 레벨에 배치해도 인스턴스별 설정 없이 50가지 고유 모션이 자동 생성된다.',
        arch: null
    },
    // ── Character ──
    {
        id: 'character-parts',
        domains: ['engine', 'ta'],
        tag: 'Character',
        title: '자동 아웃라인과 캐스케이딩 오버라이드를 가진 모듈러 캐릭터 파츠',
        problem: '런타임 파츠 교체 시 아웃라인 자동 생성, 물리 애니메이션 동기화, 교차 파츠 머티리얼 오버라이드(짧은 소매가 Body 메시의 팔을 가림)가 수동 설정 없이 필요했다.',
        solution: 'CharacterPartManagerComponent가 FName 키 슬롯(무제한) 관리. 처음에는 OutlineMaterial 을 지정하면 아웃라인용 메시를 자동으로 만들었고, 지금은 별도 메시 없이 커스텀 엔진의 슬롯별 아웃라인 머티리얼로 그린다. FPartMaterialOverride로 파츠 장착 시 다른 슬롯의 머티리얼 선언적 교체.',
        insight: '짧은 소매 파츠가 "장착 시 Body.Material[0]을 MI_Body_ArmHidden으로 교체하라"고 선언하면 매니저가 저장/복원을 자동 처리 — 모프 타겟이나 숨겨진 지오메트리 없이 팔 클리핑 해결.',
        arch: null
    },
    // ── Tool ──
    {
        id: 'lookdev',
        domains: ['ta', 'engine'],
        tag: 'Tool',
        title: 'LookDev 액터 — 모든 라이팅 변수를 하나의 제어판에서',
        problem: '톤 라이팅, 컬러 그레이딩, 블룸, GI 파라미터를 실시간으로 조정해야 하지만, 여러 PostProcess 컴포넌트가 동일 필드에 겹쳐 써서 "마지막에 쓴 놈이 이김" 버그 발생.',
        solution: 'Coordinator 패턴의 LookDevActor — 6개 독립 컴포넌트(Lighting/PP/Tonemapper/SplitCG/Character/GI)가 각각 소유한 PP 필드만 조작. DataAsset 프리셋으로 세이브/로드, 언두/리두를 지원했다. 이후 이 액터가 레벨의 포스트 프로세스 볼륨 값을 덮어쓰는 문제가 있어 액터를 없애고, 지금은 팀이 만든 패널에서 볼륨과 라이트를 직접 편집한다.',
        insight: '소유권을 감사하여 각 PP 필드를 정확히 하나의 컴포넌트에 할당하니, 15개의 죽은 CVar과 6개의 죽은 struct 필드가 발견되었다 — 이들은 한 번도 적용된 적이 없었다.',
        arch: `ALookDevActor (Coordinator)
├── LightingComp    → DirectionalLight, SkyLight
├── PPComp          → Exposure, Bloom, Vignette, Split Bloom
├── TonemapperComp  → GT7 CVar control
├── SplitCGComp     → 8-Part Split Color Grading (MID)
├── CharacterComp   → Lighting Channel, Base/Shadow Tint
├── GIComp          → Lumen, AO, GI Directionality
└── HistoryManager  → Undo/Redo`
    },
    // ── Pipeline / DevOps ──
    {
        id: 'engine-fork',
        domains: ['engine', 'pipeline'],
        tag: 'DevOps',
        title: 'UE5 엔진 포크 유지보수 — 마커 + 레지스트리 시스템',
        problem: '100+ C++ 파일, 50+ 셰이더 파일을 수정한 엔진 포크에서 Epic 업스트림 병합 시 어떤 파일이 변경되었는지 추적할 방법이 없으면 고고학적 작업이 된다.',
        solution: '모든 엔진 수정부에 // Custom Engine Start YYYY-MM-DD 마커 의무화 + ModifiedEngineFiles.md 레지스트리에 파일 경로/설명/날짜 기록. grep "Custom Engine Start"로 전체 변경 목록 즉시 확인.',
        insight: '날짜 스탬프 마커 시스템이 블랙박스 엔진 포크를 자기 문서화 감사 추적으로 변환한다 — grep 한 줄이면 업스트림 대비 전체 변경 표면이 드러난다.',
        arch: null
    },
    {
        id: 'role-pipeline',
        domains: ['pipeline', 'backend'],
        tag: 'DevOps',
        title: '아티스트는 빌드 시스템을 절대 만지지 않는 역할별 파이프라인',
        problem: '엔진 개발자는 Git+소스 빌드, 아티스트는 SVN+프리빌드 엔진. 역할별 도구가 달라 환경 구축에 1~2일 소요되고, 아티스트가 실수로 빌드를 깨뜨리는 사고 빈발.',
        solution: 'Python StudioSetup — config.toml 통합 설정, 역할별 자동 셋업(Developer: Git+Build, Character/Level: SVN+Prebuilt). FastAPI 대시보드로 팀 상태 관리. 프리컴파일 엔진 SVN NAS 배포.',
        insight: '아티스트에게 빌드 툴체인을 노출하지 않는 SVN 전용 경로를 만들면 "아티스트가 엔진 빌드를 깨뜨리는" 고전적 문제가 구조적으로 불가능해진다.',
        arch: `Developer  : 00→01→02→03→04→05→06→09 (Git+Build)
Character  : 00A→10→05→06s (SVN+Prebuilt, no maps)
Level      : 00A→10→05→06s→08 (SVN+Prebuilt+Maps)
Viewer     : 00A→10→05→06s (read-only)`
    },
    {
        id: 'svn-git-overlay',
        domains: ['pipeline'],
        tag: 'DevOps',
        title: 'SVN 콘텐츠 + Git 코드를 하나의 디렉토리에서',
        problem: '대용량 바이너리(텍스처, 메시)는 Git에 부적합하고, 코드는 SVN의 히스토리/디프가 약함. 두 도구를 별도로 운영하면 작업 디렉토리가 분리되어 빌드가 깨진다.',
        solution: 'Step 06이 SVN 바이너리 콘텐츠를 기본으로 체크아웃하고, 그 위에 Git 코드를 오버레이하여 단일 작업 디렉토리로 병합. 각 도구가 자신의 장점을 살리는 영역만 관리.',
        insight: 'SVN이 바이너리를, Git이 텍스트를 각각의 강점으로 관리하되 하나의 작업 디렉토리에서 합치면, 개발자는 Git의 히스토리/디프를 누리고 아티스트는 SVN만으로 충분하다.',
        arch: null
    },
    // ── Pipeline ──
    {
        id: 'bp-architecture',
        domains: ['engine', 'ta'],
        tag: 'Pipeline',
        title: 'Blueprint는 프로덕션 로직 레이어 — 75개 C++ 클래스의 깔끔한 유지',
        problem: '75개 C++ 클래스가 카메라, 캐릭터, 방송, LookDev 시스템에 걸쳐있을 때, 성능 크리티컬 C++ 로직과 에셋 참조 Blueprint 로직의 경계가 모호해지면 유지보수 비용이 폭증.',
        solution: 'C++는 "언제/어떻게"(카메라 수학, 입력, MPC 업데이트)를, Blueprint는 "무엇을"(어떤 에셋, 어떤 사운드, 어떤 조명) 소유. BlueprintImplementableEvent로 C++ 이벤트를 Blueprint가 구현.',
        insight: 'C++가 시스템의 타이밍과 메커니즘을 소유하고 Blueprint가 콘텐츠 참조를 소유하면, 엔지니어와 아티스트가 서로의 영역을 건드리지 않고 독립 작업 가능.',
        arch: null
    },
    {
        id: 'gamemode',
        domains: ['engine'],
        tag: 'Pipeline',
        title: 'GameMode 자동 캐릭터 디스커버리와 방송 레벨 초기화',
        problem: '5명의 버추얼 아이돌 캐릭터와 카메라, 조작 화면을 레벨마다 같은 순서로 준비해야 하지만, 기본 UE GameMode는 이 워크플로우를 지원하지 않음.',
        solution: 'AStudioGameModeBase가 BeginPlay에서 GetAllActorsOfClass로 모든 VirtualIdolCharacter를 자동 등록. 첫 번째가 Primary Idol. 등록 목록은 GameState 한 곳에서 관리하고, 카메라와 화면 표시는 그 목록을 받아 쓴다.',
        insight: 'BeginPlay에서 GetAllActorsOfClass로 자동 탐색하면, 새 캐릭터를 레벨에 놓기만 해도 시스템이 자동으로 인식한다 — 설정 제로.',
        arch: null
    },
    // ── Pipeline Automation (에셋 검증 시스템 / 카탈로그 / 생산 라이프사이클) ──
    {
        id: 'asset-validation-gate',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '규칙 위반을 세 곳에서 자동으로',
        problem: '에셋이 수백 개로 늘어 사람이 규칙 위반을 다 잡을 수 없었다.',
        solution: '올릴 때, 저장소, 엔진 세 곳에서 검사하고 해결될 때까지 추적한다.',
        image: 'card-asset-gate'
    },
    {
        id: 'sop-resolve-tracking',
        domains: ['pipeline', 'backend'],
        tag: 'DevOps',
        title: 'SOP 위반의 "해결"까지 자동 판정 — 룰이 바뀌면 과거 위반을 다시 심판한다',
        problem: '위반을 검출해 알리는 것까지는 자동이었지만, 고쳐진 것은 사람이 말해줘야 닫혔다. 게다가 룰 자체가 개정되면(새 폴더 타입 허용, 카테고리 구조 변경 등) 이미 위반으로 꽂혀 있던 항목이 영원히 열린 채 남는다. 오탐이 쌓인 알림 목록은 결국 아무도 보지 않게 된다.',
        solution: '해결 판정을 두 경로로 자동화했다. ① 수정 커밋이 들어오면 추적 중인 경로를 다시 검사해 통과 시 해결 알림을 보낸다. ② 룰이 개정되면 추적 중인 경로 전체를 현재 룰로 재판정해 "룰 개정으로 해소"를 이유와 함께 알린다. 검사 룰 정본은 감사 모듈 한 곳에 두고 커밋 훅 노드에는 같은 룰을 옮겨 두었다. 자동으로 맞춰지지는 않아, 한쪽을 고치면 다른 쪽도 확인하라고 알려 주는 장치를 붙였다. 위반 0건이면 파트별 방에 "모두 정상"을 보내 침묵과 정상을 구분했다. 퍼블리시 쪽도 같은 원리로 닫았다 — 마지막 공정이 확정되면 제작팀 방과 관리자 방에 완료를 알리고, 공정 나열 순서는 실제 파이프라인 순으로 고정했다.',
        insight: '검출만 자동화하면 목록은 반드시 썩는다. 상태 기계의 종료 전이(해결)를 자동으로 밟지 못하면 오탐이 쌓이고, 사람들이 알림을 무시하기 시작하는 순간 검출 자체가 무력해진다. 룰 개정은 "앞으로"에만 적용되는 게 아니라 "지금 열려 있는 것들"에 소급 적용돼야 한다.',
        arch: `위반 상태 기계 — 종료 전이까지 자동
검출  커밋 훅 / 엔진 감사  (같은 룰) · NAS 스캔  (별도 룰)
   ▼
추적  신규 · 재발 · 방치(7일/14일 에스컬레이션)
   ▼
해결  ① 수정 커밋 → 경로 재검사 → 통과 시 해결 알림
      ② 룰 개정   → 추적 전체 재판정 → "룰 개정으로 해소" + 이유
   ▼
정상  위반 0건 → 파트별 방 "모두 정상" (침묵 ≠ 정상)

퍼블리시  마지막 공정 확정 → 제작팀 방 · 관리자 방 완료 알림
          공정 나열 = 실제 파이프라인 순서 고정`
    },
    {
        id: 'engine-reconcile',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '저장소를 인증 없이 읽어 카탈로그와 대조하는 리컨사일 루프',
        problem: '에셋이 DCC 툴에서 완성돼도 실제 엔진(저장소 Content)에 임포트됐는지는 별개 문제다. 추적 DB(카탈로그)와 실제 저장소 상태가 어긋나면 "완료 처리됐는데 화면엔 없음"이 반복된다.',
        solution: 'svnlook으로 워킹카피 체크아웃이나 네트워크 인증 없이 서버에서 저장소 트리를 직접 읽어 {카테고리:{에셋:[변형]}} 구조를 추출하고, 카탈로그의 "엔진 반영" 컬럼을 자동으로 채운다. DCC 퍼블리시(NAS 스캔)와는 독립된 축으로 관리 — "NAS엔 있으나 엔진 미반영" = 임포트 대기 신호다. 조회 실패 시엔 전량 미반영으로 덮어쓰지 않고 판별을 보류한다. 누락 공정도 코드 기준으로 자동 비교(폴더명 수동 입력 불요).',
        insight: 'svnlook으로 서버에서 트리만 읽으면 수십 GB 워킹카피를 받지 않고도 "실제 반영 상태"를 알 수 있다. 조회가 실패했을 때 "미반영"으로 단정하지 않고 "판별 보류"로 처리하는 것이 전량 오탐 사고를 막는 핵심이다.',
        arch: `Reconcile Loop
저장소 Content (SVN)
   │  svnlook tree (인증·WC 불요)
   ▼  {category:{asset:[variations]}}
Catalog "엔진 반영" 컬럼 자동 채움
   ├── NAS 있음 + 엔진 미반영 → 임포트 대기
   ├── 조회 실패 → 판별 보류 (오탐 방지)
   └── 누락 공정 = 코드 기준 자동 비교`
    },
    {
        id: 'asset-lifecycle',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '요청부터 컨펌까지 한 줄로',
        problem: '상태가 채팅과 말로 오가 누락과 중복, 미검수 통과가 잦았다.',
        solution: '요청·시작·제출·컨펌마다 검사를 두고, 틀리면 다음으로 못 넘어가게 했다.',
        image: 'card-asset-lifecycle'
    },
    {
        id: 'automation-notify-ops',
        domains: ['pipeline', 'backend'],
        tag: 'DevOps',
        title: '위반·마감·리포트를 파트별 채팅방으로 자동 배포하는 무인 운영 레이어',
        problem: '검출 로직이 있어도 "누가 언제 무엇을 봐야 하는가"가 사람 손에 남으면 결국 방치된다. 위반 알림·마감 임박·주간 결산이 채팅과 구두로만 흘러 담당자마다 놓치는 것이 달랐고, 알림이 한꺼번에 쏟아지면 피로해져 아무도 안 보게 된다.',
        solution: '알림 대상을 파트(캐릭터/배경·소품/개발/시네마틱/관리자) 단위로 라우팅하고, 위반은 발생 즉시·정기 리포트·주간 결산으로 층을 나눠 보낸다. 마감 요청일 기준 D-3 임박/초과 에셋을 매일 아침 카테고리별 방으로 자동 발송하고, 주간 회의용 개발 리포트를 담당자·상태·기간 필터로 생성해 추적 DB에 자동 업로드한다. 방 라우팅 정본은 설정 파일 한 곳에 두고, 웹훅 같은 시크릿은 코드가 아닌 각 런타임 시크릿 스토어에서만 로드한다 — 시크릿 미설정 시 조회는 되고 발송만 건너뛴다. 실제로 이 때문에 알림이 빠진 적이 있어, 이후 작업 관리 웹에서 보내는 알림은 발송 실패를 오류 방에 알리도록 보완했다.',
        insight: '자동화의 마지막 1미터는 "검출"이 아니라 "적시에 올바른 사람 앞에 놓는 것"이다. 라우팅 정본을 코드에서 분리해 설정 한 곳에 두면 조직 개편이 있어도 코드를 안 건드리고, 시크릿 부재를 에러가 아닌 무해한 skip으로 설계하면 부분 배포 환경에서도 파이프라인이 멈추지 않는다.',
        arch: `무인 알림/리포트 운영 레이어
├── 위반 → 파트별 방 (즉시 / 정기 리포트 / 주간 결산)
├── 방치 에스컬레이션 (7일 ⚠️ / 14일 🚨) + 위반 제로 축하 🎉
├── 마감 D-3·초과 → 카테고리별 방 (매일 아침 cron)
├── 주간 개발 리포트 → 담당자·상태·기간 필터 → 추적 DB 업로드
├── 라우팅 정본 = 설정 파일 1곳 (조직 변경 = 코드 무변경)
└── 시크릿 = 런타임 스토어 로드, 미설정 시 무해 skip`
    },
    {
        id: 'automation-dry-deploy',
        domains: ['backend', 'pipeline'],
        tag: 'DevOps',
        title: '자동화를 저장소에서 배포',
        problem: '같은 규칙을 여러 곳에 복사해 두니 한쪽만 고쳐지는 사고가 반복됐다.',
        solution: '규칙 원본을 한 곳에 두고 나머지는 전달만 맡겼다. 올리면 자동으로 배포된다.',
        image: 'card-dry-deploy'
    },
    {
        id: 'asset-identity-split',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '사람이 부르는 이름과 시스템 이름을 나누다',
        problem: '이름 칸 하나를 함께 쓰다 한글이 폴더 경로에 섞여 경로가 깨졌다.',
        solution: '사람에게는 한글 이름, 시스템에는 규칙을 검사한 영문 코드를 쓰고 폴더는 그 코드로 자동으로 만든다.',
        image: 'card-asset-identity'
    },
    {
        id: 'tasks-board-sync',
        domains: ['pipeline', 'backend'],
        tag: 'DevOps',
        title: '내부 작업목록 ↔ 팀 보드 양방향 동기화 — 한 번 등록, 어디서 봐도 같은 상태',
        problem: '파이프라인 내부 작업목록과 팀이 실제로 들여다보는 협업 보드가 따로 놀았다. 새 작업을 양쪽에 수동 등록하면 하나가 빠지거나 상태가 어긋나고, 담당자가 보드에서 조정한 작업일자는 파이프라인에 반영되지 않았다.',
        solution: '내부 작업목록을 정본으로 두고 팀 보드로 자동 등록·상태를 push 하는 동시에, 팀원이 보드에서 바꾼 작업일자를 pull 로 되가져오는 양방향 동기화를 무인 사이클에 편입했다. 동기화 스코프는 수동 등재를 폐지하고 요청 DB에서 대상 보드를 자동 판정하도록 바꿨고, 신규 소품·배경 보드가 누락되던 문제는 라우팅을 설정 파일로 이관해 해소했다. 모든 연산은 멱등 — 주기가 겹쳐 재실행·중복 등록이 일어나도 같은 키로 수렴한다.',
        insight: '두 시스템을 잇는 동기화의 성패는 "방향"과 "멱등성"이다. 어느 쪽이 정본이고 어떤 필드가 어느 방향으로 흐르는지를 필드 단위로 못 박고, 모든 연산을 키 기반 멱등으로 설계하면, 크론 주기가 겹쳐 두 번 돌아도 상태가 진동하지 않는다.',
        arch: `작업목록 ↔ 팀 보드 양방향 Sync (무인 사이클)
내부 작업목록 (정본 SSOT)
├── push → 팀 보드 자동 등록 + 상태 sync
├── pull ← 팀 보드에서 조정한 작업일자 회수
├── 스코프 = 요청 DB 자동 판정 (수동 등재 폐지)
├── 라우팅 = 설정 파일 (신규 소품·배경 보드 누락 해소)
└── 전 연산 멱등 (키 기반, 재실행·중복 안전)`
    },
    // ══════════════════════════════════════
    // XROOM — 960+ commits
    // ══════════════════════════════════════
    // ── SaveLoad ──
    {
        id: 'xroom-saveload',
        domains: ['engine'],
        tag: 'SaveLoad',
        title: '3D 씬 전체를 직렬화하는 Save/Load 시스템 — 수십 번의 아키텍처 전환',
        problem: 'XROOM의 3D 씬에는 액터, 컴포넌트, MediaPlane 텍스처, Composure 설정, PPT 슬롯, 카메라 트랜스폼이 혼재. 단순 문자열 직렬화로는 오브젝트 간 참조와 고유 ID 충돌을 해결할 수 없었다.',
        solution: '문자열 → 오브젝트 기반 → 오브젝트 그래프 전체 영속화로 아키텍처를 수차례 전환. DragDrop 오브젝트의 UniqueID 중복 문제를 해결하고, Undo/Redo 시스템까지 Save/Load 위에 재구축.',
        insight: 'Save 시스템이 충분히 완전하면 Undo/Redo를 별도로 구현할 필요가 없다 — 스냅샷 저장/복원이 곧 Undo/Redo다. 이 발견으로 코드를 절반으로 줄였다.',
        arch: `Save/Load Architecture
├── Actor Serializer   — Transform, Properties, UniqueID
├── Component State    — Media, Composure, PPT, Camera
├── Object Graph       — Reference tracking, ID dedup
├── Undo/Redo          — Built on Save/Load snapshots
└── File I/O           — Async write, versioned format`
    },
    // ── Compositing ──
    {
        id: 'xroom-composure',
        domains: ['engine', 'ta'],
        tag: 'Compositing',
        title: 'Composure 크로마키 + Save/Load = 크래시 — 실시간 합성의 상태 관리',
        problem: 'UE5 Composure 플러그인으로 실시간 크로마키 합성을 구현했으나, Save/Load 시 Composure 상태 복원에서 크래시 발생. ColorResistance 토글 후 뷰포트에 잔상 아티팩트도 남았다.',
        solution: 'Composure 컴포넌트의 초기화 순서를 제어하는 예외 처리 레이어 추가. 복원 시 Composure를 먼저 해제 → 씬 로드 → 재초기화하는 3단계 프로세스. 잔상 문제는 렌더 타겟 강제 클리어로 해결.',
        insight: '실시간 합성 시스템은 "현재 프레임"에 최적화되어 있어 상태 저장/복원을 고려하지 않는다. Save/Load와 결합하려면 초기화 순서를 명시적으로 제어하는 중간 레이어가 필수다.',
        arch: `Load Sequence
1. Composure Release  — 기존 합성 파이프라인 해제
2. Scene Restore      — 액터, 미디어, 카메라 복원
3. Composure Reinit   — 크로마키 설정 재적용
4. RenderTarget Clear — 잔상 방지 강제 클리어`
    },
    // ── Streaming ──
    {
        id: 'xroom-ndi',
        domains: ['engine', 'backend'],
        tag: 'Streaming',
        title: 'NDI 비동기 이중 버퍼 — GPU→CPU 스톨 없는 1080p60 송출',
        problem: 'NDI 프레임 송출 시 GPU→CPU 텍스처 리드백에서 동기 대기가 발생하여 프레임 드롭. 실시간 방송에서 매 프레임 16.6ms 예산을 초과하면 시청자에게 끊김이 보인다.',
        solution: 'MappedTexture[2] 핑퐁 구조의 비동기 이중 버퍼 설계. 한 프레임을 NDI로 전송하는 동안 다음 프레임의 GPU 리드백을 동시 진행. 파이프라인 지연을 1프레임 이내로 억제.',
        insight: 'GPU→CPU 리드백은 본질적으로 느리다. 동기 방식으로는 해결 불가능하며, 1프레임 지연을 수용하는 비동기 핑퐁이 실시간 방송에서 유일한 실용적 해법이다.',
        arch: `Frame N:   GPU Render → Buffer[0] → NDI Send
Frame N+1: GPU Render → Buffer[1] → (waiting)
Frame N+2: GPU Render → Buffer[0] → NDI Send (Buffer[1])
                         ↑ ping-pong ↑`
    },
    {
        id: 'xroom-ndi-audio',
        domains: ['engine', 'backend'],
        tag: 'Streaming',
        title: 'NDI 오디오 채널 자동 다운믹스/업믹스',
        problem: 'NDI 소스마다 오디오 채널 수가 다름(예: 8ch 수신 → 2ch 출력). 채널 미스매치 시 무음 또는 왜곡 발생. 사용자가 매번 오디오 설정을 수동으로 맞추는 것은 비현실적.',
        solution: '자동 다운믹스/업믹스 알고리즘 구현. 초과 채널은 합산 후 정규화, 부족 채널은 평균으로 생성. Float32→Int16 변환 포함. 어떤 NDI 소스든 자동으로 출력 포맷에 맞춰 재생.',
        insight: '오디오 채널 불일치는 방송 현장에서 가장 흔한 문제다. "항상 자동으로 맞추기"가 "옵션으로 선택하기"보다 현장 안정성이 높다 — 방송 중에는 설정을 건드릴 시간이 없다.',
        arch: null
    },
    {
        id: 'xroom-ffmpeg',
        domains: ['engine', 'backend'],
        tag: 'Streaming',
        title: 'FFmpeg를 UE5 안에서 — 인프로세스에서 프로세스 분리로',
        problem: 'UE5 내부에서 FFmpeg 라이브러리를 직접 링크하면 인코딩 크래시가 에디터 전체를 죽인다. 연속 녹화 시 메모리 누수도 발생.',
        solution: '초기 인프로세스 방식에서 별도 프로세스 스폰 방식으로 전환. UE5는 파이프로 프레임을 전달하고 FFmpeg 프로세스가 독립적으로 인코딩. 오디오 녹음, 타임코드 표시, 파일 관리까지 모듈 분리.',
        insight: '서드파티 네이티브 라이브러리가 호스트 앱을 크래시시킬 수 있다면 프로세스를 분리하라. 파이프 통신의 오버헤드는 크래시 복구 비용보다 항상 저렴하다.',
        arch: `v1: UE5 ←link→ FFmpeg.dll  (crash = editor dead)
v2: UE5 ←pipe→ FFmpeg.exe  (crash = respawn)
         ├── Video pipe (raw frames)
         ├── Audio pipe (PCM)
         └── Control pipe (start/stop/config)`
    },
    // ── PPT ──
    {
        id: 'xroom-ppt',
        domains: ['ta', 'engine'],
        tag: 'Tool',
        title: '3D 엔진 안의 PPT — 79커밋으로 만든 프레젠테이션 시퀀서',
        problem: '3D 가상 공간에서 프레젠테이션을 하려면 카메라 이동, 오브젝트 표시/숨김, 미디어 전환, 이펙트를 시간 기반으로 제어해야 한다. PowerPoint와 같은 UX를 3D 엔진에서 구현해야 했다.',
        solution: '슬롯 기반 시퀀서 설계 — 각 슬롯이 카메라 트랜스폼, 오브젝트 가시성, 미디어 상태, 전환 효과(Fade/Dissolve/Shake)를 소유. 자동 재생, 루프, 페이지 업/다운, 멀티카메라를 지원.',
        insight: '시퀀서의 각 슬롯이 "상태 스냅샷"이라고 정의하면, 전환은 두 스냅샷 간 보간이 된다. 이 추상화가 카메라, 오브젝트, 미디어를 단일 인터페이스로 통합한다.',
        arch: `PPT Sequencer
├── Slot[N]  — Camera, Visibility, Media, Effects
├── Transition — Fade, Dissolve, Camera Shake
├── Playback  — Auto/수동, Loop, Duration
└── Integration — Save/Load, Multi-Camera, MediaPlane`
    },
    // ── MediaPlane ──
    {
        id: 'xroom-mediaplane',
        domains: ['engine'],
        tag: 'Tool',
        title: 'GC가 라이브 미디어를 죽인다 — MediaPlane과 가비지 컬렉션 전쟁',
        problem: 'UE5의 가비지 컬렉션이 라이브 비디오/웹캠 텍스처를 사용 중인데도 회수. MediaPlane에서 라이브 피드가 갑자기 검은 화면으로 바뀌는 현상이 간헐적으로 발생.',
        solution: '미디어 리소스의 소유권을 MediaPlane 컴포넌트가 명시적으로 AddToRoot 또는 강한 참조로 보유하도록 재설계. JPG 임포트 에러, 잔상 제거, 멀티 임포트 등 미디어 생명주기 전반을 재구축.',
        insight: 'UE5 GC는 "현재 사용 중"인지가 아니라 "참조 체인이 있는지"를 본다. 동적으로 생성된 미디어 리소스는 반드시 명시적 소유권을 설정해야 GC에서 보호된다.',
        arch: null
    },
    // ── Networking ──
    {
        id: 'xroom-multiplayer',
        domains: ['engine', 'backend'],
        tag: 'Networking',
        title: 'Command 패턴으로 멀티플레이어 상태 동기화',
        problem: 'XROOM의 멀티플레이어에서 오브젝트 선택, 이동, 삭제를 서버 권위(Server-Authoritative)로 처리해야 했다. 직접 RPC 호출 방식은 명령어 종류가 늘어날수록 스파게티 코드화.',
        solution: 'Command 패턴을 도입하여 모든 사용자 액션을 직렬화 가능한 Command 객체로 캡슐화. 서버에서 실행 후 결과를 클라이언트에 리플리케이트. DOREPLIFETIME으로 PlayerController 상태 동기화.',
        insight: 'Command 패턴은 네트워크 동기화와 Undo/Redo를 동시에 해결한다 — Command를 서버에 보내면 동기화, 스택에 쌓으면 Undo다.',
        arch: `Client → Command Object → Server Execute → Replicate
         ├── SelectCmd   — Object selection sync
         ├── MoveCmd     — Transform replication
         ├── DeleteCmd   — Server-authoritative removal
         └── UndoStack   — Command history for Undo/Redo`
    },
    // ── Auth ──
    {
        id: 'xroom-jwt',
        domains: ['engine', 'backend'],
        tag: 'Networking',
        title: 'C++에서 JWT 검증 — 크로스 플랫폼 타입 호환성 문제',
        problem: 'UE5의 C++ 환경에서 JWT 토큰을 검증할 때 inttypes.h 호환성 문제 발생. 검증 실패 시 재시도 로직이 없어 일시적 네트워크 오류에도 로그인 실패.',
        solution: 'inttypes 전용 빌드로 크로스 플랫폼 호환성 확보. HTTPManager를 GameInstance로 이동하여 인증 상태를 앱 생명주기와 동기화. JWT 디코더를 패치 브랜칭에 통합하여 인증된 업데이트만 허용.',
        insight: 'C++ 게임 엔진에서 웹 표준(JWT)을 사용할 때는 타입 시스템의 차이가 가장 큰 장벽이다. 라이브러리를 "있는 그대로" 링크하지 말고 엔진의 타입 체계에 맞게 래핑해야 한다.',
        arch: null
    },
    // ── Delivery ──
    {
        id: 'xroom-launcher',
        domains: ['frontend', 'pipeline'],
        tag: 'Delivery',
        title: 'Electron 런처 CI/CD — 멀티 아키텍처 빌드와 코드사인 벽',
        problem: 'XROOM의 Electron 런처를 x86/x64/ARM에서 빌드하고 자동 업데이트를 지원해야 했다. Windows 코드사인이 없으면 자동 업데이트가 차단되는 문제 발견.',
        solution: 'GitHub Actions로 멀티 아키텍처 CI/CD 구축(183커밋). 코드사인 미적용 환경에서는 홈페이지 리다이렉트로 우회. Firebase 연동, API 엔드포인트 관리, 토큰 환경변수를 자동화.',
        insight: 'Electron 자동 업데이트는 코드사인을 사실상 필수로 요구한다. 코드사인 인프라가 없다면 웹 기반 업데이트 안내가 현실적인 대안이다.',
        arch: `GitHub Actions CI/CD
├── Build    — x86 / x64 / ARM
├── Sign     — (skipped → web redirect fallback)
├── Release  — GitHub Releases auto-publish
└── Update   — Electron autoUpdater → Homepage redirect`
    },
    {
        id: 'xroom-patch',
        domains: ['engine', 'backend'],
        tag: 'Delivery',
        title: 'SharedPointer 충돌 — 비동기 청크 다운로드 후 메모리 크래시',
        problem: 'XROOM의 CDN 기반 청크 패치 시스템에서 비동기 다운로드 완료 후 SharedPointer 충돌로 크래시 발생. 데이터테이블 청크 분리 후 더 빈번해짐.',
        solution: '비동기 다운로드 콜백에서 SharedPointer 소유권이 불명확했던 문제 발견. 다운로드 완료 시점에 원본 포인터가 이미 해제된 경우가 원인. Weak → Shared 승격 패턴으로 콜백 안전성 확보. 재연결 시도 로직 추가.',
        insight: '비동기 콜백에서 SharedPointer를 직접 캡처하면 수명이 예측 불가능해진다. WeakPtr로 캡처 후 콜백 진입 시 Shared로 승격하는 패턴이 비동기 C++ 코드의 정석이다.',
        arch: null
    },
    {
        id: 'xroom-3ch-deploy',
        domains: ['backend', 'pipeline'],
        tag: 'Delivery',
        title: '3채널 동시 배포 — Steam + Electron + AWS 버전 동기화',
        problem: 'Steam, Electron 런처, AWS 서버 3개 배포 채널의 버전이 각각 관리되어 업데이트 시 동기화 실패 빈번. 사용자마다 다른 버전을 사용하는 파편화 발생.',
        solution: '중앙 Version API 서버 구축. Electron 런처 자동 업데이트 + SteamPipe 브랜치 관리 + AWS CDN을 통합. 델타 패칭으로 업데이트 크기 80% 감소.',
        insight: '멀티채널 배포에서 "각 채널이 독립적으로 버전을 관리"하면 반드시 파편화된다. 단일 Version API가 진실의 원천(Source of Truth)이 되어야 한다.',
        arch: `Version API (Source of Truth)
├── Steam      — SteamPipe branch management
├── Electron   — autoUpdater + GitHub Releases
└── AWS CDN    — Chunked delta patching (80% smaller)`
    },
    // ── Event ──
    {
        id: 'xroom-event-branch',
        domains: ['pipeline'],
        tag: 'DevOps',
        title: 'CES부터 두바이까지 — 이벤트 드리븐 브랜치 아키텍처',
        problem: 'XROOM은 CES, 두바이, WIS, NextRise, 대구 등 10개 이상의 글로벌 이벤트에 커스텀 빌드를 납품. 각 이벤트마다 다른 기능 조합이 필요하지만 메인라인 제품과 동기화도 유지해야 했다.',
        solution: '이벤트별 브랜치(v2.0.0_CES, v2.5.0_Dubai, v3.0.0_Daegu_Composure 등)를 메인라인에서 분기 → 커스터마이징 → 이벤트 종료 후 유용한 기능만 메인에 체리픽. 27개 버전 릴리스를 2년간 관리.',
        insight: '이벤트 브랜치는 "쓰고 버리는 것"이 아니라 "실전 테스트 환경"이다. 이벤트에서 검증된 기능만 메인라인에 머지하면 제품 안정성이 자연스럽게 올라간다.',
        arch: `main ─── v1.0 ─── v2.0 ─── v2.5 ─── v3.0
              ↓         ↓         ↓         ↓
            CES    Dubai/WIS  NextRise   Daegu
              └── cherry-pick useful features back ──→ main`
    },
    // ══════════════════════════════════════
    // Notion 주간보고/기술문서 기반 카드
    // ══════════════════════════════════════
    // ── Broadcast ──
    {
        id: 'notion-timecode',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: '5대 장비의 타임코드를 1ms 이내로 맞추는 동기화 아키텍처',
        problem: 'Vicon 모캡 PC, MotionBuilder PC, UE5 PC, iPhone(ARKit), ATEM 스위처 — 5종 장비가 각자의 시계를 사용. 방송 중 립싱크가 3~4프레임(~130ms) 어긋나고, 모캡-영상 간 동기화도 불안정.',
        solution: 'NAS를 NTP 서버로 지정하여 전체 장비의 시계를 중앙 동기화. Genlock(하드웨어 프레임 동기)은 적용하지 않고 네트워크 시계 동기를 기준으로 운영했다. iPhone은 NTP 수동 설정 + LiveLink Time Offset 보정. ATEM Fairlight Audio Delay ~100ms로 립싱크 보정. 방송 전 박수 테스트로 캘리브레이션.',
        insight: 'NTP(소프트웨어 동기화)와 Genlock(하드웨어 동기화)은 역할이 다르다. NTP는 ms 단위 시계 통일, Genlock은 프레임 정확(frame-accurate) 동기화. 지금은 NTP로 시계를 맞추고 오디오 지연을 보정하는 데까지 적용했고, 프레임 단위로 정확히 맞추려면 Genlock이 더 필요하다.',
        arch: `NAS (NTP Server) ─── 로컬 네트워크 타임 마스터
├── NTP → Vicon Tracker PC
├── NTP → MotionBuilder PC
├── NTP → UE5 PC (DeckLink)
├── NTP → iPhone (LiveLink Face)
└── 수동시계 → ATEM Constellation
                  ├── REF OUT → DeckLink (Genlock, 미적용)
                  ├── REF OUT → HyperDeck (Genlock, 미적용)
                  └── Fairlight Delay ~100ms (립싱크)`
    },
    {
        id: 'notion-osc',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: 'Stream Deck 하나로 멀티 PC 동시 제어 — OSC 원격 방송 시스템',
        problem: '라이브 방송 중 카메라 전환과 캐릭터 의상 변경을 여러 대의 PC(메인/백업)에서 동시에 실행해야 한다. 각 PC에 직접 접근하면 지연이 발생하고, 한 대만 명령이 빠지면 화면이 불일치.',
        solution: 'UE5에 OSC 서버(포트 8000)를 구현하고 Stream Deck에서 버튼 하나로 여러 PC에 동시 명령 전송. 캐릭터별 의상 세트 변경(/studio/costume/{name}/set)과 채널별 카메라 소스 전환을 OSC 경로로 매핑. 카메라는 초기에 네 채널(/studio/channel/{1-4}/source)을 버튼으로 바로 바꿨고, 이후 채널을 3개로 줄이면서 카메라 버튼은 다음 화면만 예약하고 컷 버튼을 눌러야 송출되게 바꿨다.',
        insight: '방송 현장에서는 "1개 버튼 = 1개 동작"이 철칙이다. 버튼 하나가 같은 명령을 각 PC에 따로 보내 두 대를 함께 제어한다. 패킷이 빠질 수 있어, 이후 컷 명령에는 올릴 카메라 이름도 함께 실어 두 PC가 같은 화면으로 맞춰지게 했다.',
        arch: `Stream Deck → OSC (PC마다 같은 명령 전송)
├── UE5 Main Server (port 8000)
│     ├── /studio/channel/1/source 2  → Camera Switch
│     └── /studio/costume/all/set 3   → Costume Change
└── UE5 Backup Server (port 8000)
      └── (동일 명령 동시 수신)`
    },
    // ── Rendering ──
    {
        id: 'notion-cvm',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: 'GT7 CVM 톤매퍼 — 밝은 빨강이 노란색으로 변하는 문제 해결',
        problem: 'UE5 기본 Film 톤매퍼는 밝은 빨강 하이라이트에서 Hue Shift가 발생하여 노란색으로 변한다. 버추얼 아이돌의 빨간 의상이나 조명에서 의도하지 않은 색상 변화가 나타남.',
        solution: 'Gran Turismo 7의 Color Volume Mapping(CVM) 톤매퍼를 엔진에 구현. ICtCp 색공간에서 Chroma를 보존하는 톤매핑으로 Hue Shift 방지. LUT 생성 시에만 연산하여 per-pixel 추가 비용 제로. BlendRatio 값으로 채널별 톤매핑과 색 보존 톤매핑의 비율을 조절할 수 있다.',
        insight: 'Film 톤매퍼의 Hue Shift는 RGB 공간에서 채도를 보존하려다 발생한다. 지각적 색공간(ICtCp)에서 처리하면 밝기가 올라가도 색상이 유지된다 — 연산 위치를 LUT로 한정하면 런타임 비용은 0이다.',
        arch: `Film Tonemapper (기본)
  RGB → Filmic Curve → Hue Shift 발생

GT7 CVM Tonemapper (구현)
  RGB → ICtCp 변환 → Chroma 보존 톤매핑
      → ChromaFade(Start/End) → Hue 안정
      → LUT 생성 시에만 연산 (per-pixel 비용 0)`
    },
    {
        id: 'notion-rt-shadow',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: 'RT Shadow 채널 분리 — 얼굴에 머리카락 그림자가 지지 않게',
        problem: '캐릭터 얼굴에 머리카락 그림자가 레이트레이싱으로 드리워지면 셀 셰이딩 미감이 깨진다. Raster Shadow뿐 아니라 RT Shadow 경로에서도 선택적으로 그림자를 필터링해야 했다.',
        solution: '처음에는 Raster와 RT Shadow 양쪽에 채널 필터링을 넣었다가 되돌리고, RT 경로에만 다시 구현했다. AnyHitShader에 ShadowCastChannel/ReceiveChannel 비트 AND 비교 로직을 추가해 얼굴(Channel=0)은 RT 그림자를 무시하고 바디(Channel=1)는 머리카락 그림자를 받게 했다. 이 채널 기능은 UE 5.8 이식 뒤 라이트 쪽 조절 기능으로 역할이 옮겨 가면서 제거했다.',
        insight: 'NPR에서 그림자는 "물리적 정확성"이 아니라 "미적 제어"가 목적이다. 채널 기반 필터링으로 아티스트가 어떤 오브젝트가 어디에 그림자를 드리울지 완전히 제어할 수 있어야 한다.',
        arch: `Shadow Channel Filtering
Face  (Receive=0): Shadow = 1.0 (항상 밝음)
Body  (Receive=1): Hair Shadow 정상 수신
Hair  (Cast=1):    Face에는 그림자 안 드리움

RT Path: AnyHitShader → CastChannel & ReceiveChannel 비트 비교
Raster:  채널 필터를 시험 적용한 뒤 되돌림`
    },
    {
        id: 'notion-mrt-limit',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: 'D3D12 MRT 8장 제한 vs Toon 전용 버퍼 3개 — 아키텍처 선택',
        problem: 'D3D12에서 MRT(Multiple Render Targets)는 최대 8개. Toon 전용 데이터를 위해 MRT8(ToonDataA) + MRT9(ToonDataC)를 추가하면 UE5의 Substrate 머티리얼 시스템과 렌더타겟이 충돌.',
        solution: '렌더 타깃이 8개를 넘으면 크래시가 나는 문제를 겪고, Substrate를 쓰는 경로와 쓰지 않는 경로의 타깃 구성을 함께 정리했다. 별도 ToonBufferPass를 시도했으나 풀 머티리얼 재평가 비용이 너무 높아 롤백 → 베이스패스 MRT 출력에 ToonDataA/C를 통합했다. 확장용으로 넣은 ToonDataC는 쓰는 곳이 없어 곧 빼고, 타깃 한 장을 아꼈다.',
        insight: 'MRT를 추가하는 것보다 "기존 패스에서 데이터를 함께 출력"하는 것이 거의 항상 효율적이다. 별도 패스 = 머티리얼 재평가 비용. 같은 패스에 MRT 추가 = 대역폭 비용만. 후자가 압도적으로 싸다. (후속 — 이 양자택일은 엔진 5.8 업그레이드에서 Toon을 Substrate BSDF 타입으로 직접 이관해 해소했다. [툰 셰이딩을 Substrate로 이관] 참조)',
        arch: `시도 1: ToonBufferPass (별도 패스)
  → 머티리얼 전체 재평가 필요 → 비용 과다 → 롤백

시도 2: BasePass MRT 확장 (채택)
  MRT0-7: 기존 GBuffer (Substrate 미사용 시)
  MRT8:   ToonDataA (Cast/Receive/ToonModel/SCF/HairOffset)
  MRT9:   ToonDataC (확장용, 쓰지 않아 곧 제거)
  CustomData: ToonDataB (Specular Smooth/Offset + Outline)`
    },
    // ── Pipeline ──
    {
        id: 'notion-dashboard',
        domains: ['frontend', 'pipeline'],
        tag: 'Pipeline',
        title: '설치형 런처를 웹 대시보드로',
        problem: '설치형 런처는 멈추고 글자가 깨져 30인 조직에 배포하기 어려웠다.',
        solution: '웹으로 바꿔 저장소 상태와 실행 로그를 역할별 화면에서 보게 했다.',
        image: 'card-dashboard'
    },
    {
        id: 'notion-python-pipeline',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: 'bat/ps1 스크립트 전량 삭제 — Python 패키지로 파이프라인 일원화',
        problem: 'bat와 PowerShell 스크립트가 혼재하면서 인코딩 충돌(LF/CRLF, UTF-8/CP949), 환경변수 미전파, em-dash 파싱 에러 등 셸 간 호환성 문제가 반복 발생.',
        solution: 'bat/ps1 스크립트를 전량 삭제하고 studio-pipeline Python 패키지로 일원화. setup-developer/character/level/viewer 4개 원클릭 명령으로 역할별 셋업 분리. pip install로 설치하고, Windows 작업자 PC마다 같은 명령으로 동작한다.',
        insight: '셸 스크립트는 빠르게 만들 수 있지만 조직에 배포하면 OS/인코딩/버전 차이가 모든 장점을 상쇄한다. Python 패키지는 초기 투자가 크지만 "한 번 만들면 어디서나 동일하게 동작"한다.',
        arch: null
    },
    {
        id: 'notion-prebuilt-100gb',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '프리컴파일 엔진 50GB → 100GB — 누락된 것들의 발견',
        problem: '프리컴파일 엔진을 5개 핵심 폴더만 패키징(~50GB)해서 아티스트에게 보냈더니, Generated 파일(자동생성 헤더), 서드파티 라이브러리(.lib/.dll), 플러그인 헤더(.hpp/.h) 누락으로 빌드/실행 실패.',
        solution: 'Generated 폴더, 서드파티 라이브러리, 플러그인 헤더/라이브러리를 모두 포함하도록 패키징 범위 확대. ElectronicNodes 플러그인이 .cpp를 #include하는 비표준 패턴 → 화이트리스트 예외 처리. ~100GB로 늘려 아티스트 PC에서 동작하게 했다. 이후 다른 PC에서 프로젝트를 빌드할 때 오류가 나와, 파일을 손으로 고르는 대신 엔진이 제공하는 공식 설치용 빌드 방식으로 바꿨다.',
        insight: '프리컴파일 배포에서 "컴파일된 바이너리만 주면 된다"는 착각이 가장 위험하다. Generated 헤더, 서드파티 링크 라이브러리, 플러그인 퍼블릭 헤더까지 포함해야 실제로 동작한다.',
        arch: `v1 패키징 (~50GB) — 실패
├── Binaries/   ✓
├── Content/    ✓
├── Plugins/    (바이너리만)
├── Generated/  ✗ ← 자동생성 헤더 누락
└── ThirdParty/ ✗ ← .lib/.dll 누락

v2 패키징 (~100GB) — 성공
├── Binaries/   ✓
├── Content/    ✓
├── Plugins/    ✓ (헤더 + 라이브러리 + 화이트리스트)
├── Generated/  ✓
└── ThirdParty/ ✓`
    },
    // ── DevOps ──
    {
        id: 'notion-docker-nas',
        domains: ['backend', 'pipeline'],
        tag: 'DevOps',
        title: '한 사람이 빠져도 돌아가는 팀 서버',
        problem: '계정과 업데이트를 수작업으로 관리해, 담당자가 빠지면 관리도 멈췄다.',
        solution: '이미 있는 사내 장비에 팀 서버를 올려 가입 승인과 현황 관리를 자동화했다.',
        image: 'card-team-server'
    },
    // ── Animation ──
    {
        id: 'notion-foot-fix',
        domains: ['ta', 'engine'],
        tag: 'MoCap',
        title: '모캡 까치발 보정 — Pelvis 이동에서 Mesh 위치로 전환한 이유',
        problem: 'Vicon 모캡 데이터에서 퍼포머와 캐릭터 간 체형 차이로 까치발(Tiptoe) 문제 발생. 초기에 Pelvis 본을 이동하여 높이를 보정했으나 다리가 늘어나는 부작용 발생.',
        solution: 'Pelvis 본 이동 대신 Mesh 자체의 위치를 조절하여 전체 높이 보정(다리 늘어남 없음). FootTiptoeFixComponent + AnimNode로 발목/발가락 회전 오프셋을 실시간 조절. Link Both Feet 모드로 양발 동시 조절, Blend Weight + Smoothing Factor로 급격한 변화 방지.',
        insight: '본 이동은 IK 체인에 영향을 미치지만 Mesh 이동은 렌더링 공간에서만 작용한다. 높이 보정은 "본 계층구조 밖에서" 처리해야 다리 길이에 영향을 주지 않는다.',
        arch: `v1: Pelvis Bone Move → 다리 IK 체인 영향 → 다리 늘어남
v2: Mesh Position Offset → IK 체인 무관 → 정상 비율 유지

FootTiptoeFixComponent
├── Height Offset     (-30~+30cm, Mesh 위치)
├── Foot Rotation     (Pitch/Roll/Yaw ±45°)
├── Toe Rotation      (Pitch/Roll/Yaw ±45°)
├── Link Both Feet    (양발 동시 조절)
└── Blend Weight      (보정 강도 + 스무딩)`
    },
    // ── D:\SoulX Documents ──
    {
        id: 'xroomlite-iteration',
        domains: ['engine', 'frontend'],
        tag: 'Tool',
        title: 'XROOMLite 22버전 반복 — v1.0에서 v2.0까지의 진화',
        problem: 'XROOM 풀 빌드는 100GB+ 용량에 초기 셋업 시간이 길어 신규 인원 온보딩과 빠른 프로토타이핑이 불가능했다.',
        solution: 'XROOMLite를 독립 프로젝트로 분리하여 22개 버전을 반복. v1.0 기본 뷰어 → v1.5 에셋 로딩 최적화 → v1.8 네트워크 동기화 → v2.0 풀 기능 경량 버전까지 점진적으로 발전.',
        insight: '거대한 프로젝트를 경량 서브셋으로 분리하면 온보딩 시간이 수일에서 수시간으로 단축된다. 22번의 버전 반복은 "한번에 완성"보다 점진적 검증이 더 빠르다는 것을 증명한다.',
        arch: `XROOMLite Version History
├── v1.0~v1.4  — Core Viewer (기본 렌더링 + 카메라)
├── v1.5~v1.7  — Asset Optimization (로딩 속도 개선)
├── v1.8~v1.9  — Network Sync (멀티유저 테스트)
└── v2.0       — Full-Feature Lite (프로덕션 경량 빌드)`
    },
    {
        id: 'bci-unreal',
        domains: ['engine', 'ai'],
        tag: 'Networking',
        title: 'Brain-Wave × Unreal — EEG 신호를 실시간 UE5 인터랙션으로',
        problem: 'Emotiv EEG 헤드셋의 뇌파 데이터를 Unreal Engine에서 실시간으로 수신하여 인터랙션에 활용해야 했으나, EEG SDK와 UE5 사이에 직접 통신 경로가 없었다.',
        solution: 'OpenViBE로 EEG 신호를 전처리한 후 OSC 프로토콜로 UE5에 전송. UE5 OSC 플러그인으로 수신하여 집중도/이완도를 실시간 변수로 매핑. 뇌파 상태에 따라 환경 변화, 오브젝트 인터랙션 트리거.',
        insight: 'BCI(Brain-Computer Interface)를 게임 엔진에 연결할 때 OSC는 저지연·범용성에서 최적의 미들웨어다. EEG 원본 데이터보다 OpenViBE에서 전처리된 특징값을 전송하는 것이 안정성과 반응 속도 모두에서 유리하다.',
        arch: `Emotiv EEG Headset
├── Raw EEG Signal → OpenViBE
│   ├── Band-pass Filter (Alpha/Beta/Theta)
│   ├── Feature Extraction (집중도/이완도)
│   └── OSC Output (localhost:9000)
└── UE5 OSC Plugin
    ├── /brain/focus    → 환경 라이팅 변화
    ├── /brain/relax    → 파티클 밀도 제어
    └── /brain/trigger  → 오브젝트 인터랙션`
    },
    {
        id: 'paraguay-delivery',
        domains: ['backend', 'pipeline'],
        tag: 'Delivery',
        title: '파라과이 방송 시스템 납품 — 현지 교육까지 포함한 글로벌 딜리버리',
        problem: '한국에서 개발한 실시간 방송 시스템을 파라과이 현지에 납품해야 했다. 네트워크 환경, 하드웨어 세팅, 운영 인력의 기술 수준이 모두 한국과 달랐다.',
        solution: '시스템을 모듈화하여 현지 네트워크에 맞춘 설정 프리셋 제공. DeckLink SDI + NDI 이중화로 안정성 확보. 현지 운영자 대상 교육 매뉴얼 작성 및 직접 트레이닝 수행.',
        insight: '글로벌 납품에서 기술보다 중요한 것은 "현지 운영자가 독립적으로 운영할 수 있는가"이다. 모듈화된 설정 프리셋과 현지어 매뉴얼이 원격 지원 비용을 90% 줄여준다.',
        arch: `Global Delivery Pipeline
├── Pre-Delivery
│   ├── Network Assessment (현지 대역폭 측정)
│   ├── Hardware Spec Matching (DeckLink/NDI 호환)
│   └── Config Preset Generation (현지 최적화)
├── On-Site Setup
│   ├── SDI + NDI Dual Path (이중화)
│   ├── Timecode Sync (LTC/MTC)
│   └── Failover Testing
└── Training
    ├── Operator 매뉴얼 (현지어)
    ├── Hands-on Workshop (3일)
    └── Remote Support Channel`
    },
    {
        id: 'ai-workflow',
        domains: ['ai', 'pipeline'],
        tag: 'Pipeline',
        title: 'AI 워크플로우 R&D — ComfyUI + n8n + NAS 자동화 파이프라인',
        problem: 'AI 이미지 생성(StableDiffusion)을 프로덕션 워크플로우에 통합하려면 수동 프롬프트 입력 → 결과 확인 → 후처리의 반복이 병목이었다.',
        solution: 'ComfyUI로 노드 기반 생성 파이프라인 구축, n8n으로 트리거·후처리·저장을 자동화. NAS Docker에 ComfyUI 서버를 배포하여 팀 공유. React 프론트엔드로 비개발자도 프롬프트 입력 가능.',
        insight: 'AI 도구의 프로덕션 도입은 "모델 성능"보다 "워크플로우 자동화"가 핵심이다. n8n 같은 로우코드 오케스트레이터가 개발자와 아티스트 사이의 갭을 메워준다.',
        arch: `AI Production Pipeline
├── Frontend (React)
│   └── Prompt Input UI → n8n Webhook
├── Orchestration (n8n)
│   ├── Trigger → ComfyUI API
│   ├── Result Polling
│   ├── Post-Processing (upscale, crop)
│   └── NAS Storage Upload
├── Generation (ComfyUI on NAS Docker)
│   ├── StableDiffusion XL
│   ├── ControlNet (포즈/깊이)
│   └── Custom LoRA Models
└── Output → Slack Notification + Gallery`
    },
    {
        id: 'webgl-photobooth',
        domains: ['frontend'],
        tag: 'Tool',
        title: 'WebGL Photo Booth — React + WebGL 실시간 카메라 필터',
        problem: '이벤트 현장에서 참가자 사진을 실시간으로 촬영하고 커스텀 필터를 적용하여 즉석 출력해야 했다. 네이티브 앱 설치 없이 브라우저만으로 동작해야 했다.',
        solution: 'React로 UI를 구성하고 WebGL 셰이더로 실시간 카메라 필터 적용. getUserMedia API로 카메라 접근, Canvas → WebGL 파이프라인으로 프레임 단위 처리. 크로마키, 배경 합성, 스티커 오버레이를 실시간 렌더링.',
        insight: 'WebGL 셰이더는 브라우저에서도 GPU 가속을 활용할 수 있어 네이티브 앱 수준의 실시간 이미지 처리가 가능하다. 설치 없는 즉시 접근성이 이벤트 현장에서는 결정적 장점이다.',
        arch: `WebGL Photo Booth
├── Camera Input (getUserMedia)
│   └── MediaStream → Canvas → WebGL Texture
├── WebGL Pipeline
│   ├── Chroma Key Shader (배경 제거)
│   ├── Color Grading (LUT 필터)
│   ├── Sticker Overlay (알파 블렌딩)
│   └── Background Composite
├── UI (React)
│   ├── Filter Selector
│   ├── Countdown Timer
│   └── Preview + Retake
└── Output
    ├── Canvas.toBlob() → Download
    └── Direct Print (ESC/POS)`
    },
    {
        id: 'xroom-design-system',
        domains: ['frontend'],
        tag: 'Tool',
        title: 'XROOM Design System — 커스텀 컬러 시스템부터 컴포넌트 라이브러리까지',
        problem: 'XROOM UI가 기획·개발·디자인 간 일관성 없이 파편화되어 있었다. 같은 버튼이 화면마다 다른 색상·크기·간격으로 구현되어 유지보수와 신규 화면 제작 속도가 저하.',
        solution: '커스텀 컬러 팔레트(Primary/Secondary/Semantic)를 정의하고, Figma 기반 컴포넌트 라이브러리를 4단계로 구축. 토큰 → 원자 → 분자 → 유기체 계층 구조로 UE5 UMG 위젯과 1:1 매핑.',
        insight: '디자인 시스템은 "예쁜 컴포넌트 모음"이 아니라 "의사결정의 일관성"이다. 컬러 토큰 하나를 변경하면 전체 UI에 자동 반영되는 구조가 팀 규모와 무관하게 품질을 보장한다.',
        arch: `XROOM Design System (4-Part)
├── Part 1: Color System
│   ├── Primary Palette (Brand Colors)
│   ├── Secondary Palette (UI States)
│   ├── Semantic Colors (Success/Warning/Error)
│   └── Dark/Light Theme Tokens
├── Part 2: Typography + Spacing
│   ├── Type Scale (12/14/16/20/24/32)
│   └── Spacing Grid (4px base unit)
├── Part 3: Component Library
│   ├── Atoms (Button, Input, Badge, Icon)
│   ├── Molecules (Card, Form Group, Nav Item)
│   └── Organisms (Header, Sidebar, Modal)
└── Part 4: Figma ↔ UMG Mapping
    └── Token Export → UE5 Widget Blueprint`
    },
    {
        id: 'unity-porting-lessons',
        domains: ['engine', 'pipeline'],
        tag: 'Pipeline',
        title: 'Unity 포팅 프로젝트 — 중단에서 얻은 교훈',
        problem: 'XROOM의 일부 기능을 Unity로 포팅하여 크로스 플랫폼 지원을 검토했다. UE5 고유 기능(Nanite, Lumen, GBuffer 커스텀)에 대한 의존도가 예상보다 높았다.',
        solution: '코어 로직(네트워킹, 세션 관리)은 포팅에 성공했으나, 렌더링 파이프라인 차이로 비주얼 패리티 달성이 불가하다고 판단하여 프로젝트를 중단. 크로스 엔진 호환 가능한 모듈과 불가능한 모듈을 명확히 분류하여 문서화.',
        insight: '"실패한 프로젝트"에서 가장 큰 수확은 엔진 종속성 지도다. 어떤 모듈이 이식 가능하고 어떤 것이 불가능한지를 실증적으로 파악한 경험은, 이후 아키텍처 설계에서 결합도를 의식적으로 낮추게 만들었다.',
        arch: `Unity Porting Assessment
├── ✅ Portable (성공)
│   ├── Session Management (C# 재작성)
│   ├── Network Protocol (Shared Lib)
│   └── UI Logic (MVVM 패턴)
├── ❌ Non-Portable (UE5 종속)
│   ├── Nanite Mesh → Unity Mesh 호환 X
│   ├── Lumen GI → Unity Light Probe 대체 불가
│   ├── GBufferT (커스텀 MRT) → SRP 한계
│   └── Niagara FX → VFX Graph 재작성 필요
└── 📋 Lesson: 코어 로직은 엔진 독립적으로,
    렌더링은 엔진 네이티브로 설계`
    },
    {
        id: 'xroom-architecture',
        domains: ['engine', 'pipeline'],
        tag: 'Pipeline',
        title: 'XROOM 아키텍처 — 모듈 분리와 확장 방향 설계',
        problem: 'XROOM이 커지면서 기능 간 결합도가 높아져 하나의 모듈 수정이 다른 모듈에 영향을 주는 문제가 빈번해졌다. 신규 기능 추가 시 사이드 이펙트 파악에 시간이 과도하게 소요.',
        solution: 'XROOM을 Core/Rendering/Network/Content 4개 레이어로 분리. 각 레이어는 인터페이스로만 통신하고, 도식화를 통해 의존성 방향을 단방향으로 강제. AI/WebRTC 등 신규 모듈은 Plugin 형태로 독립 추가.',
        insight: '아키텍처 도식화는 코드 리뷰보다 먼저 해야 한다. 화살표 방향이 순환하는 순간 기술 부채가 시작된다. 모듈 간 의존성을 시각적으로 관리하면 리팩터링 시점을 사전에 감지할 수 있다.',
        arch: `XROOM Architecture (4-Layer)
├── Core Layer
│   ├── Session Manager
│   ├── Config System
│   └── Event Bus (단방향 메시지)
├── Rendering Layer
│   ├── ToonPipeline (GBufferT)
│   ├── Compositing (가상+실사 합성)
│   └── Post-Processing Chain
├── Network Layer
│   ├── Replication (UE5 NetDriver)
│   ├── NDI/SDI Bridge
│   └── OSC Controller
├── Content Layer
│   ├── Asset Manager
│   ├── Level Streaming
│   └── Save/Load System
└── Plugin Slots
    ├── AI Module (ComfyUI Bridge)
    ├── WebRTC (브라우저 스트리밍)
    └── BCI (뇌파 인터페이스)`
    },
    // ── Cross-Domain Versatility ──
    {
        id: 'azure-kinect-lidar',
        domains: ['engine', 'ai'],
        tag: 'Tool',
        title: 'Azure Kinect + LiDAR — 깊이 센서 기반 인터랙티브 설치',
        problem: '전시 공간에서 관객의 위치와 동작을 실시간으로 인식하여 인터랙티브 콘텐츠를 구동해야 했다. 일반 카메라로는 깊이 정보가 없어 정확한 공간 추적이 불가능.',
        solution: 'Azure Kinect의 ToF 깊이 센서와 LiDAR 포인트 클라우드를 결합하여 3D 공간 맵핑. Body Tracking SDK로 스켈레톤 추출 후 Unreal Engine에 실시간 전달. LiDAR는 넓은 공간 커버리지, Kinect는 정밀 제스처 인식으로 역할 분담.',
        insight: '깊이 센서마다 최적 거리와 정밀도가 다르다. Azure Kinect(0.5~5m 정밀)와 LiDAR(5~50m 광역)를 조합하면 좁은 무대부터 넓은 전시장까지 하나의 시스템으로 커버할 수 있다.',
        arch: `Depth Sensor Pipeline
├── Azure Kinect (정밀 트래킹)
│   ├── ToF Depth (0.5~5m)
│   ├── Body Tracking SDK → 32 Joints
│   └── → UE5 LiveLink
├── LiDAR (광역 감지)
│   ├── Point Cloud (5~50m)
│   ├── Clustering → 관객 위치
│   └── → Zone Trigger
└── Fusion
    ├── 근거리: Kinect 제스처
    └── 원거리: LiDAR 존 진입`
    },
    {
        id: 'electron-launcher',
        domains: ['frontend', 'pipeline'],
        tag: 'Pipeline',
        title: '스스로 업데이트하는 데스크톱 런처',
        problem: '사용자가 직접 버전을 확인하고 받아야 해서 버전이 제각각이었다.',
        solution: '런처가 켜질 때 버전을 확인하고 바뀐 파일만 받아 적용한다.',
        image: 'card-launcher'
    },
    {
        id: 'smart-factory',
        domains: ['engine', 'frontend'],
        tag: 'Delivery',
        title: '스마트 팩토리 — Unreal Engine 기반 제조업 시각화',
        problem: '제조업 현장의 생산 라인 데이터를 실시간으로 시각화해야 했다. 기존 SCADA 시스템은 2D 대시보드에 한정되어 공간적 맥락(어떤 라인의 어떤 장비인지)을 직관적으로 파악하기 어려웠다.',
        solution: 'Unreal Engine으로 공장 3D 디지털 트윈을 구축. 센서 데이터를 실시간으로 수신하여 장비별 상태(가동/정지/이상)를 3D 모델에 색상으로 매핑. 관리자가 가상 공간을 돌아다니며 현장 파악 가능.',
        insight: '게임 엔진의 렌더링 능력은 게임 밖에서도 강력하다. 3D 시각화만으로 제조업 관리자의 의사결정 속도가 달라진다 — "어디가 문제인가"를 텍스트 로그 대신 공간으로 보여주는 것.',
        arch: `Smart Factory Digital Twin
├── Data Layer
│   ├── PLC / Sensor → OPC-UA
│   └── Real-time DB → REST API
├── UE5 Visualization
│   ├── Factory 3D Model (1:1 Scale)
│   ├── Equipment Status (Color Coding)
│   ├── Production Line Flow Animation
│   └── Alert Overlay (이상 감지)
└── Interface
    ├── Desktop Viewer
    └── Packaged Build (배포)`
    },
    {
        id: 'xr-education',
        domains: ['engine'],
        tag: 'Delivery',
        title: '제주·대구 XR교육 — 메인 강사로 커리큘럼 기획부터 실습까지',
        problem: 'XR(VR/AR) 기술을 비개발자 교육생에게 전달해야 했다. Unreal Engine의 학습 곡선이 높아 단기 과정에서 실질적 결과물을 만들어내기 어려웠다.',
        solution: '커리큘럼을 직접 기획하여 "결과물 우선" 접근법 채택. 첫 날부터 완성된 프로젝트를 배포하고 역순으로 각 기능을 분해·학습. Blueprint 중심으로 진입 장벽을 낮추되, C++ 확장 포인트를 미리 설계하여 심화 교육 연결.',
        insight: '기술 교육에서 가장 중요한 것은 "첫 성공 경험의 속도"다. 이론→실습이 아니라 실습→이론 순서가 비개발자의 동기를 유지시킨다. 강사 경험은 곧 기술 문서화·온보딩 설계 역량으로 직결된다.',
        arch: `XR Education Program
├── Day 1: 완성 프로젝트 배포 + 체험
├── Day 2~3: 기능 분해 + Blueprint 실습
│   ├── VR Interaction (Grab, Teleport)
│   ├── AR Marker Tracking
│   └── UI + Audio Integration
├── Day 4: 개인 프로젝트 제작
└── Day 5: 발표 + 피드백
    └── 결과물: 개인 VR/AR 체험 앱`
    },
    {
        id: 'steam-gs-launch',
        domains: ['backend', 'pipeline'],
        tag: 'Delivery',
        title: 'Steam 런칭 + GS인증 — 프로덕트 배포의 전 과정',
        problem: 'XROOM을 상용 제품으로 출시하려면 Steam 스토어 등록, Steamworks SDK 통합, GS(Good Software) 인증까지 동시에 진행해야 했다. 개발팀 규모가 작아 모든 과정을 소수가 직접 수행.',
        solution: 'Steamworks SDK를 Unreal 프로젝트에 통합하고, SteamPipe로 빌드 자동 업로드 파이프라인 구축. GS인증은 테스트 시나리오 문서화 + 결함 관리 + 성능 기준 충족을 직접 수행. 스토어 페이지 에셋(스크린샷, 영상, 설명)도 직접 제작.',
        insight: '소규모 팀에서 런칭까지 도달하려면 "개발 외의 모든 것"도 직접 해야 한다. 스토어 등록, 인증, 마케팅 에셋 제작 경험은 프로덕트 감각의 핵심이다. GS인증 과정은 QA 프로세스를 체계화하는 계기가 되었다.',
        arch: `Product Launch Pipeline
├── Steam
│   ├── Steamworks SDK Integration
│   ├── SteamPipe Auto-Upload (CI)
│   ├── Store Page (스크린샷, 트레일러)
│   ├── Achievement / Cloud Save
│   └── Branch Management (stable/beta)
├── GS Certification
│   ├── Test Scenario Documentation
│   ├── Defect Tracking & Resolution
│   └── Performance Benchmark Pass
└── Marketing
    ├── Trailer Video Production
    └── Press Kit / Media Assets`
    },
    {
        id: 'opencv-photobooth',
        domains: ['engine', 'ai'],
        tag: 'Tool',
        title: 'C++ OpenCV 키오스크 포토부스 — 하드웨어 직접 제어',
        problem: '이벤트 현장용 포토부스를 제작해야 했다. 상용 솔루션은 커스터마이징이 제한적이고, 카메라·프린터·결제 단말기를 하나의 시스템으로 통합해야 했다.',
        solution: 'C++ WinForms 기반 키오스크 앱 제작. OpenCV로 카메라 캡처 + 실시간 필터(크로마키, 보정), ESC/POS 프로토콜로 포토 프린터 직접 제어, 시리얼 통신으로 결제 단말기 연동. 전체를 키오스크 모드로 잠금.',
        insight: '하드웨어 직접 제어(시리얼, ESC/POS, USB 카메라)를 다뤄본 경험은 소프트웨어만으로 해결할 수 없는 문제를 이해하게 해준다. "연결"의 마지막 1%는 항상 물리적 인터페이스에서 결정된다.',
        arch: `Kiosk Photo Booth (C++)
├── Camera (OpenCV)
│   ├── USB Camera Capture
│   ├── Chroma Key Filter
│   ├── Color Correction
│   └── Background Composite
├── Payment (Serial)
│   ├── Card Terminal (COM Port)
│   └── Cash Acceptor (Serial)
├── Print (ESC/POS)
│   ├── Photo Printer Direct Control
│   └── Layout Template Engine
└── Kiosk Mode
    ├── Fullscreen Lock
    └── Watchdog (Auto-Restart)`
    },
    {
        id: 'threejs-homepage',
        domains: ['frontend'],
        tag: 'Tool',
        title: 'Three.js + React — 회사 홈페이지 3D 인터랙티브',
        problem: '회사 홈페이지에 XROOM의 3D 기술력을 보여줄 인터랙티브 요소가 필요했다. 일반적인 정적 페이지로는 "실시간 3D 플랫폼 회사"라는 아이덴티티를 전달하기 어려웠다.',
        solution: 'React + react-three-fiber로 3D 씬을 홈페이지에 직접 임베딩. Three.js 기반 인터랙티브 모델 뷰어, 파티클 이펙트, 스크롤 연동 카메라 애니메이션 구현. Suspense + lazy loading으로 3D 에셋 로딩 최적화.',
        insight: '웹 3D는 "멋진 데모"가 아니라 "첫 로딩 3초 이내"가 핵심이다. react-three-fiber의 선언적 API는 React 생태계와 자연스럽게 통합되어 3D를 UI 컴포넌트처럼 관리할 수 있게 해준다.',
        arch: `3D Interactive Homepage
├── React (SPA)
│   ├── Page Router
│   ├── Styled Components
│   └── i18next (다국어)
├── react-three-fiber
│   ├── 3D Model Viewer (GLTF)
│   ├── Particle Effects
│   ├── Scroll-linked Camera
│   └── Suspense + Lazy Loading
└── Deploy
    └── Vercel / GitHub Pages`
    },
    {
        id: 'studio-xam-webrtc',
        domains: ['frontend', 'backend'],
        tag: 'Streaming',
        title: '3D 공간 안의 화상 회의',
        problem: '기존 화상 회의 서비스는 3D 공간과 합칠 수 없었다.',
        solution: '참가자 영상을 3D 화면에 직접 입혀 한 공간에서 회의하게 했다.',
        image: 'card-webinar'
    },
    // ══════════════════════════════════════
    // StudioSetup v1.16.x — 최신 개발 동기화
    // ══════════════════════════════════════
    // ── Setup ──
    {
        id: 'delta-prebuilt',
        domains: ['backend', 'pipeline'],
        tag: 'DevOps',
        title: '100GB 엔진, 셰이더만 바뀌면 셰이더만 전송',
        problem: '업데이트할 때마다 100GB를 모두가 다시 받아야 하는 구조였다.',
        solution: '셰이더만 바뀌면 셰이더만 보내고, 나머지는 설치본을 나눠 보낸다.',
        image: 'card-delta'
    },
    // ── AI ──
    {
        id: 'mcp-toolset',
        domains: ['engine', 'pipeline'],
        tag: 'Tool',
        title: '우리 규칙을 아는 AI 툴셋',
        problem: '엔진 기본 AI 툴은 재질을 만들 수 있어도 우리 규칙은 몰랐다.',
        solution: '규칙에 맞게 만들고 검사하는 툴 6종을 엔진 플러그인으로 만들었다. 값은 넣은 뒤 다시 읽어 확인한다.',
        insight: 'AI에게 도구를 주는 일의 핵심은 "더 많은 기능"이 아니라 "조직의 규칙이 박힌 더 높은 단위"다. 노드 156개를 조립할 수 있는 범용 툴보다, 마스터에서 파생하고 규칙을 검사하는 툴 6개가 실제 작업을 끝낸다. 그리고 엔진 수정 대신 프로젝트 플러그인에 두면 포크 마커·업그레이드 부담이 0이다.',
        arch: `자체 MCP 툴셋 (프로젝트 플러그인 · 엔진 수정 0)
에디터 ─ 툴셋 레지스트리 ─ MCP 서버 ─ AI 클라이언트
   └ 머티리얼 툴셋 6종
      읽기: 마스터 목록 · 규칙 검사(단일/폴더) · 파라미터 조회
      쓰기: MI 파생 · 파라미터 일괄 설정 (명시적 지시 조건)
검사 룰
  Error   엔진 기본 Toon 사용 / 커스텀과 혼용 / MPC 하드리밋
  Warning 네이밍 프리픽스 / 마스터 위치 이탈 / 빈 텍스처
  Info    툰 BSDF 없음 (실사 배경은 정상)
호환: 구 버전 에디터엔 레지스트리 없음 → 기본 비활성 + 명시 활성화`,
        image: 'card-ai-toolset'
    },
    {
        id: 'ai-authoring-pipeline',
        domains: ['pipeline', 'ta'],
        tag: 'Pipeline',
        title: '말로 설명하면 만들어지는 제작 파이프라인 — 머티리얼 · Fur · 이펙트',
        problem: '머티리얼 하나, 이펙트 하나를 만들려면 에디터에서 노드와 모듈 값을 손으로 쌓아야 한다. 룩 하나를 시험하는 비용이 커서 "일단 만들어 보고 판단"이 안 되고, 만든 결과가 SOP를 지켰는지는 또 사람이 확인해야 한다.',
        solution: '자체 MCP 툴셋 위에 "구두 지시 → 생성 → 규칙 검사"를 한 호흡으로 묶었다. 원하는 룩을 말로 설명하면 마스터에서 MI를 파생하고 파라미터를 일괄 설정한 뒤 규칙 검사까지 돌아간다. 실제 산출물도 냈다. 처음 만들 때는 엔진 기본 MCP 툴을 썼고, 자체 툴셋은 그 뒤 털 재질을 다듬고 캐릭터별 값을 넣는 데 썼다 — 의상용 장모 Fur 마스터(셸·카드 겸용, 노멀 방향 밀어내기 WPO + 중력 처짐 + 빗질 탄젠트 + 바람, 커스텀 Toon BSDF 핀 연결)를 노드 156개로 생성·컴파일 검증하고, 셸 메시 자동 베이크(겹 수 · 털 슬롯 · 버텍스 마스크 부분 베이크)를 우클릭 메뉴와 콘솔 래퍼로 붙였다. 툰 VFX 7종과 상자 터짐 이펙트를 같은 방식으로 제작했고, 모캡 클린업(손 떨림 스무딩 · 눈동자 시선 보정)도 도구화했다. 당시에는 신규 엔진에서 저장한 에셋을 아티스트용 구 버전 에디터가 열지 못해, 재생성 스크립트(텍스처·MI·시스템 복제 + 렌더러 프로퍼티 지정)와 손으로 넣을 값의 체크리스트를 분리해 이식 경로까지 만들었다. 이식된 결과가 자기 폴더 밖을 참조하지 않도록 의존 복제·참조 교체·재검사를 하는 정리 스크립트도 함께 썼다. 이후 모두 신규 엔진으로 옮겨 이 이식 절차는 더 쓰지 않는다.',
        insight: '"AI가 만들어 준다"의 실제 병목은 생성이 아니라 검증과 이식이다. 생성 직후 규칙 검사를 같은 흐름에 넣고, 버전이 다른 배포 환경으로 옮기는 절차까지 스크립트로 못박아야 비로소 프로덕션 파이프라인이 된다. 만드는 속도가 빨라질수록 "틀린 것도 빨리 쌓인다"는 리스크가 같이 커지기 때문이다.',
        arch: `구두 지시 기반 제작 루프
말로 설명 ─► MCP 툴셋 ─► 생성 ─► 규칙 검사 ─► 저장
                              └ 컴파일 확인 · 화면 캡처로 다시 확인
산출물
├── Fur 마스터 (노드 156) — 셸/카드 겸용 · WPO 길이 · 중력/빗질/바람
│     └ 셸 메시 자동 베이크 (겹 수 · 털 슬롯 · 버텍스 마스크 부분 베이크)
├── 툰 VFX 7종 + 상자 터짐 이펙트
└── 모캡 클린업 — 손 떨림 스무딩 · 눈동자 시선 보정
구 버전 이식 경로 (엔진 통일 전까지 사용)
  재생성 스크립트(자동) + 모듈 값 체크리스트(수작업) + 참조 정리(폴더 밖 의존 0)
다음 단계: 모캡 클린업 · 룩뎁 프리셋 · 에셋 QA 툴셋으로 확장`
    },
    {
        id: 'claude-harness',
        domains: ['pipeline', 'ai'],
        tag: 'Pipeline',
        title: 'AI를 막는 장치도 테스트한다',
        problem: '저장소 세 곳의 규칙이 서로 달라, AI가 엉뚱한 규칙을 적용할 수 있었다.',
        solution: '수정한 파일에 맞는 규칙을 골라 주고, 어긴 수정은 훅이 막는다. 조용히 꺼져 있던 훅을 찾은 뒤, 막아야 할 입력과 통과할 입력을 자동으로 확인한다.',
        insight: 'AI 페어 프로그래밍의 확장성은 "모델 성능"이 아니라 "규칙을 코드로 강제하는 하네스"에서 나온다. 훅이 마커 없는 수정을 물리적으로 막으면, 실수가 리뷰가 아니라 저장 시점에 걸린다.',
        arch: `Context Router (파일 경로 → 규칙 분기)
CustomEngine/  → C++ Epic 표준 + 수정 마커 훅
StudioProject/ → UE5 프로젝트 규칙
src/pipeline/  → Python 규칙
       │
Custom Sub-Agents
├── Engine Reviewer  — 마커 날짜/표준 감사
├── Shader Debugger  — 톤 셰이더 채널 격리
└── SVN Resolver     — Git 오버레이 충돌 진단
       │
Feedback Loop → 신뢰도 5/5 → 사람 확인 → 규칙 승격`,
        image: 'card-ai-guardrail'
    },
    // ── Engine ──
    {
        id: 'engine-58-port',
        domains: ['engine', 'pipeline'],
        tag: 'Rendering',
        title: 'UE 5.8 엔진 이식을 약 2주에',
        problem: '지난 이식은 패치를 다시 붙이는 방식이라 파일이 옮겨지면 손으로 메워야 했다.',
        solution: '끊긴 엔진 역사를 원본에 이어 붙여 정식 병합으로 바꿨다. 충돌 44개 파일은 하나씩 이유를 적고 정했다.',
        image: 'card-engine-port'
    },
    {
        id: 'substrate-toon-bsdf',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: '엔진 기본 툰과 우리 툰을 함께 쓰는 구조',
        problem: '새 엔진이 우리 툰의 번호를 먼저 써서 첫 기동에 셀 셰이딩이 꺼졌다.',
        solution: '우리 툰을 별도 BSDF로 등록하고 재질 번역부터 조명, 패스트레이싱까지 이었다. 툰 데이터는 픽셀당 20바이트에 담는다.',
        image: 'card-substrate'
    },
    {
        id: 'engine-57-port',
        domains: ['engine', 'pipeline'],
        tag: 'Rendering',
        title: 'AI로 일주일 만에 끝낸 UE 5.5→5.7 엔진 포팅 — 762개 수정 마커 자동 재적용',
        problem: '5.5.4 커스텀 엔진에 누적된 762개의 // Custom Engine 마커(158개 파일). 엔진 메이저 업그레이드 때 이걸 수작업으로 재적용하면 수 주~수개월이 걸리고 누락 위험이 크다.',
        solution: '직접 구축한 Claude Code 프로덕션 하네스(엔진 마커 검증 훅 + 컨텍스트 라우터 + 3개 레포 지휘)로 마커 추출 파서와 3-way 머지 재적용 파이프라인을 구동 — 762개 마커를 459개 패치(387 marked block + 72 orphan hunk)로 분해해 클린 5.7 베이스라인에 재적용. 사전 점검에서는 195개 파일 중 192개(98.5%)가 자동 적용 가능으로 나왔고, 실제로는 142개가 그대로 들어갔다. 충돌이 난 50개는 손으로 풀었고, 자동 적용이 안 된 3개는 따로 처리했다. AI 시스템과 이 하네스의 합작으로 포팅부터 충돌 디버깅·빌드 안정화까지 약 일주일에 마무리했다.',
        insight: '엔진 포크의 진짜 자산은 코드가 아니라 "무엇을 왜 바꿨는지"의 메타데이터다. 이것을 마커·레지스트리·검증 훅으로 규율화한 하네스가 있었기에 AI가 메이저 업그레이드를 고고학이 아니라 "패치 재적용 + 디버깅" 문제로 압축할 수 있었다 — 일주일이라는 속도는 AI 시스템과 그 위에 내가 설계한 하네스의 합작이다.',
        arch: `762 마커 블록 (158 파일, 5.5.4 base)
    → 파서 추출 → 459 패치
        ├── 387 marked_blocks
        └── 72 orphan_hunks
    → 클린 5.7 베이스라인 3-way 머지
        ├── 142 파일 자동 재적용 (사전 점검 98.5%)
        ├── 50 파일 수작업 충돌 해결
        └── 3 파일 재구현 (IR 마이그레이션 등)`
    },
    // ── Project ──
    {
        id: 'live-interaction',
        domains: ['engine', 'ta'],
        tag: 'Broadcast',
        title: '생방송 중에 작동하는 인터랙션 — 모캡으로 조작하는 미니게임과 OSC 연출',
        problem: '생방송에는 되감기가 없다. 출연자가 화면 안에서 무언가를 집고, 색을 바꾸고, 게임을 하는 연출은 전부 런타임에 한 번에 성공해야 한다. 그런데 연출이 늘어날수록 오퍼레이터가 외워야 할 버튼과 순서도 같이 늘어나, 사고 확률이 기능 수에 비례해 올라간다.',
        solution: '연출을 "기능"이 아니라 "컴포넌트 + OSC 경로 한 줄"로 정의했다. 캐릭터 머티리얼 0~1 페이드, 나이아가라 버스트 등장·퇴장, 원격 카운트다운, 양손 독립 프랍 그랩과 손 VFX, 손 안에서 커지며 등장하는 스케일 팝, 바닥에 그리는 척하는 데칼·이펙트 2버튼, 라디오 튜너 사운드, TV 화면 채널 전환, 레벨 시퀀스 트리거까지 같은 규칙으로 붙였다. 마이크 소리에 반응하는 주파수 대역 비주얼라이저는 따로 만들었고, 손뼉·스냅 감지는 만들어 본 뒤 정리했다. 압권은 모션캡처 팔 포즈로 조작하는 벽돌깨기 미니게임 — 3x6 벽돌, 60초 타이머, 깊이 분리와 사망선, 서브 랜덤화, 속도 3단계를 플러그인으로 구현하고 라운드·플레이어·속도를 OSC와 물리 버튼에서 제어하며, 실제 방송에 투입했다. 물리 버튼 배치는 레벨 덱으로 자동 생성되고, 상태 피드백은 "지금 값"이 아니라 "목표값" 기준으로 돌아온다.',
        insight: '라이브 인터랙션의 난이도는 기능 구현이 아니라 "한 번에 성공해야 한다"는 제약에 있다. 그래서 늘려야 할 것은 기능이 아니라 규칙의 일관성이다 — 모든 연출을 같은 컴포넌트 형태로 쪼개 같은 OSC 규칙으로 노출하고, 버튼 배치를 자동 생성하고, 상태를 목표값으로 돌려받게 만들면, 오퍼레이터가 기억할 것이 없어진다. 사람이 외우지 않아도 되는 만큼만 안전하다.',
        arch: `라이브 인터랙션 아키텍처
출연자 (모캡) ──► 팔 포즈 판정 ──► 미니게임 플러그인
                                   ├ 3x6 벽돌 · 60초 · 사망선
                                   ├ 서브 랜덤화 · 속도 3단계
                                   └ 라운드/플레이어 ◄── OSC · 물리 버튼
오퍼레이터 (물리 버튼) ──► OSC 경로 1줄 ──► 연출 컴포넌트
   ├ 텍스처 체인지 (머티리얼 0~1 페이드)
   ├ 디졸브 (나이아가라 버스트 등장/퇴장)
   ├ 프랍 그랩 (양손 독립 · 손 VFX · 스케일 팝)
   ├ 데칼/이펙트 (바닥 스프레이 "그리는 척")
   ├ 카운트다운 · 시퀀스 재생
   └ 오디오 (라디오 튜너) · 대역별 비주얼라이저는 마이크 입력으로 별도 동작
          │
   레벨 덱 자동 생성 + 목표값 기준 상태 피드백
          └ 오퍼레이터가 외울 것 = 0`
    },
    {
        id: 'broadcast-ready',
        domains: ['engine', 'pipeline'],
        tag: 'Broadcast',
        title: '방송 준비 검사 — 생방송 직전 5개 카테고리 프리플라이트',
        problem: '라이브 방송 직전 카메라 커버리지·조명·캐릭터 상태·오디오 싱크·오버레이 중 하나만 빠져도 사고로 이어진다. 사람이 체크리스트로 확인하면 반드시 놓친다.',
        solution: '레벨 배치, 캐릭터, 마이크 잡기, 원격 조작 이름, 방송 설정의 5개 카테고리를 에디터에서 자동으로 검사한다. 직전 검사보다 상태가 나빠지면 경고한다. 방송용 GameMode Override가 빠져 있으면 오류로 표시한다. 처음에는 서버 시작 같은 일부 항목에 원클릭 수정 버튼도 있었지만, 방송 전 배치와 설정만 보는 화면으로 바꾸면서 뺐다.',
        insight: '생방송은 되돌릴 수 없으므로 문제는 방송 전에 드러나야 한다. 처음에는 자동 수정까지 넣었지만, 방송 전 검사는 배치와 설정만 보고 방송 중 상태는 따로 감시하도록 나누는 편이 맞았다.',
        arch: null
    },
    {
        id: 'cuesheet-notion',
        domains: ['pipeline', 'engine'],
        tag: 'Broadcast',
        title: 'Notion 큐시트를 가져와 방송 씬 세팅까지 — 기획 문서에서 시작하는 준비',
        problem: '방송 큐시트(씬 순서·캐릭터·소품·타이밍)를 기획자는 Notion에서 관리하지만, 엔진에서는 매번 수작업으로 씬을 다시 세팅한다. 큐가 바뀌면 동기화 누락이 잦다.',
        solution: 'Notion 큐시트/런다운 테이블을 읽어(배경·캐릭터·소품·큐 순서·타이밍) 대시보드 큐시트로 가져온다. 엔진에서는 큐시트 파일을 불러와 캐릭터와 의상, 소품을 배치하고 배경이 맞는지 확인하게 했다. 엔진 쪽 불러오기는 이후 방송 점검 화면을 정리하면서 없앴고, 지금은 대시보드 큐시트로 쓴다.',
        insight: '기획 도구를 SSOT(단일 진실 원천)로 삼으면 "문서와 실제 세팅의 불일치"가 구조적으로 사라진다. 사람이 두 번 입력하지 않는 파이프라인이 현장 사고를 가장 많이 줄인다.',
        arch: null
    },
    // ── DCC ──
    {
        id: 'dcc-retarget-sop',
        domains: ['ta', 'pipeline'],
        tag: 'MoCap',
        title: '모캡 옮기기 자동화와 소품 규칙',
        problem: '모캡을 캐릭터에 옮기는 일이 매번 수작업이었고 소품 규칙도 제각각이었다.',
        solution: '캐릭터 인식부터 가져오기, 리타겟까지 버튼 하나로 자동화하고, 소품을 두 종류로 나눠 규칙을 정했다.',
        image: 'card-retarget'
    },
    // ── Tool ──
    {
        id: 'asset-validation',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '에셋 검증 시스템 — 3소스 자동 감사와 리더보드 거버넌스',
        problem: '30인 팀의 에셋 규칙 위반(네이밍·경로·포맷)을 사람이 리뷰하면 놓치고, 지적하면 감정 소모가 생긴다. 위반이 방치되면 빌드가 깨진다.',
        solution: 'SVN 커밋 훅 + NAS 30분 스캔 + 엔진 에셋 감사 3개 소스가 위반을 탐지. 카테고리별(캐릭터·소품·배경·시네마틱) Google Chat 방으로 라우팅. 즉시/일일/주간 알림 + 7일 경고·14일 위험 에스컬레이션. 주간 해결 리더보드로 수정을 독려하고 위반 0 도달 시 축하. 처음에는 스프레드시트 웹앱으로 현황판을 만들었고, 이후 폐기하고 채팅 알림과 작업 데이터베이스로 합쳤다.',
        insight: '팀 거버넌스에서 "지적"은 감정을 만들지만 "리더보드"는 동기를 만든다. 자동 탐지가 사람을 대신하고 게임화가 규칙 준수를 자발적으로 만든다.',
        arch: `3 Validation Sources
├── SVN post-commit hook → 경로/네이밍 규칙 검사
├── NAS 스캔 (30분, 평일 09-18) → 신규/해결 비교
└── 엔진 에셋 감사 → 방별 결과 알림 (초기에는 리더보드 화면)
        │
Category Routing → Google Chat 방
├── 캐릭터 / 소품·배경 / 개발 / 시네마틱
        │
Escalation: 🆕 즉시 · 09시 일일 · 금 17시 주간
            ⚠️ 7일 · 🚨 14일 · 🎉 위반 0`
    },
    {
        id: 'streamdeck-plugin',
        domains: ['frontend', 'engine'],
        tag: 'Broadcast',
        title: 'Stream Deck 커스텀 플러그인 — 물리 버튼으로 생방송 지휘',
        problem: '라이브 방송 디렉터가 카메라 전환·캐릭터별 팔로우캠·가시성 토글을 키보드로 조작하면 느리고 실수한다. 어떤 버튼이 어떤 채널인지 시각 피드백이 없다.',
        solution: 'TypeScript/Node 기반 Stream Deck 커스텀 플러그인 제작. Property Inspector로 버튼별 파라미터 설정. 처음에는 카메라 버튼이 채널에 바로 연결됐지만, 지금은 프리뷰에 올린 뒤 CUT 버튼으로만 송출한다. 팔로우캠은 타겟 캐릭터별 색상으로 구분해 시인성 확보. 명시적 ON/OFF 가시성 토글 + 초기 상태 설정. OSC로 UE 엔진에 직접 전송.',
        insight: '방송 현장 UI의 핵심은 "버튼을 보면 무슨 일이 일어날지 안다"이다. 캐릭터별 색상과 명시적 상태 표시가 생방송 중 오조작을 막는다.',
        arch: null
    },
    // ══════════════════════════════════════
    // 문서 기반 종합 반영 — Engine
    // ══════════════════════════════════════
    {
        id: 'toon-light-params',
        domains: ['ta', 'engine'],
        tag: 'Rendering',
        title: 'DNABLE — 광원마다 25개 파라미터를 갖는 톤 라이팅',
        problem: 'PBR 광원은 세기·색만 있으면 되지만, 셀 셰이딩은 광원별로 셰이딩 경계의 부드러움·오프셋·림라이트·반음영 색을 아티스트가 개별 제어해야 한다. 엔진 기본 라이트 구조로는 이 데이터를 픽셀까지 전달할 방법이 없었다.',
        solution: 'Directional/Point/Spot/Rect 모든 광원에 25개 톤 파라미터(5개 그룹: 기본 라이팅·셰이딩 형태·FlatNormal 거리·림라이트·페넘브라 틴트)를 추가. LightComponent → ShaderParameters → DeferredLightData → BxDF로 전파. smoothstep 기반 셰이딩 경계, 백페이스 반전 방지(NoL<0 클램프), 17개 Blueprint 세터로 시퀀서 키프레임까지 지원했다. 이후 팀에서 툰 셰이딩을 LUT 방식으로 바꾸면서 광원별 파라미터는 대부분 정리했고, 지금은 광원마다 툰 적용과 보조광 여부만 켜고 끈다.',
        insight: '조명을 "물리량"이 아니라 "아트 파라미터"로 재정의하면, 라이팅 아티스트가 프로그래머 없이 광원 하나하나의 셀 룩을 조각할 수 있다. 핵심은 그 25개 값을 렌더 스레드 끝(BxDF)까지 손실 없이 흘려보내는 데이터 배관이다.',
        arch: `Per-Light Toon Parameters (25)
├── 기본 라이팅 (4)   — Default/Base Lighting on·intensity
├── 셰이딩 형태 (4)   — Smooth(0~1), Offset(-1~1), FlatNormal
├── FlatNormal 거리 (3) — Distance, RangeMode, Offset
├── 림라이트 (9)      — Intensity, Color, Width, Threshold,
│                       ScreenSpace/Fresnel Contribute, Exponent
└── 페넘브라 틴트 (5) — Mode(None/Solid/Ramp), Color, Ramp texture
      │
LightComponent → ShaderParameters → DeferredLightData
             → AreaLight.ToonLight → ToonBxDF (픽셀)`
    },
    {
        id: 'toon-shadow-blur',
        domains: ['ta', 'engine'],
        tag: 'Rendering',
        title: 'DNABLE — 셀 경계를 부드럽게, sqrt로 대비를 되살린 섀도우 블러',
        problem: '셀 셰이딩의 딱딱한 그림자 경계(step 함수)를 부드럽게 하려고 가우시안 블러를 걸면, 평균화 때문에 값이 0.5 근처로 뭉쳐 대비가 죽고 흐리멍덩해진다.',
        solution: '전용 ToonShadow 타깃(R16F 단일 채널)에 다단계 가우시안 블러(Q1~Q5, 3~6 mip 다운샘플)를 적용한 뒤 sqrt()로 중간값 대비를 복원(sqrt(0.5)≈0.71). BO_Min 블렌드로 합성하고, 하드 마스크(ForceShadow/ForceLit)는 블러 이후에 적용해 우선순위를 보장. PPV 게이팅으로 끄면 GPU 비용 0. 이후 팀이 셀 경계를 LUT 방식으로 바꾸면서 이 블러 패스는 제거됐고, 지금은 LUT 결과를 블러하는 다른 패스가 그 역할을 한다.',
        insight: '가우시안은 값을 0.5로 수렴시키므로 그대로 쓰면 대비가 사라진다. sqrt 한 번이 평균화된 분포를 다시 밝은 쪽으로 밀어 셀 셰이딩 특유의 대비를 되살린다.',
        arch: `ToonShadow (R16F) 파이프라인
1. Clear → (0,0,0,1)  alpha seed (BO_Min용)
2. Setup → ToonShadow.r 단일 채널
3. Multi-Stage Gaussian (Q1=3 … Q5=6 stage)
4. sqrt(blur) → alpha, BO_Min 합성
5. ShadowOverride: lerp(cel,0,Force) → lerp(_,1,Lit)
   (하드 마스크가 소프트 경계보다 우선)`
    },
    {
        id: 'toonactor-pivot',
        domains: ['engine', 'ta'],
        tag: 'Rendering',
        title: 'DNABLE — 16×16 GPU 텍스처로 광원별 얼굴 평탄화 피벗 전파',
        problem: '캐릭터 얼굴을 평평하게(FlatNormal) 셰이딩하려면 "어느 지점을 기준으로 노멀을 평탄화할지" 피벗이 필요한데, 이 피벗이 캐릭터마다·광원마다 다르다. Directional 광원은 픽셀별 피벗까지 알아야 한다.',
        solution: 'ToonActorComponent가 씬에 피벗을 등록하면 16×16 RGBA32F 텍스처(픽셀 하나에 캐릭터 하나의 피벗)에 컴퓨트 셰이더로 기록. 라이트 패스가 이 텍스처를 샘플해 광원-피벗 거리를 계산하고, RangeMode(Relative/Absolute)로 거리 기반 평탄화 강도를 조절. Directional은 픽셀별 피벗을 RT에 출력해 재사용했다. 이후 툰 셰이딩 구조를 바꾸면서 이 피벗 방식은 제거됐다.',
        insight: '"어느 캐릭터의 어느 부위를 어느 광원 기준으로 평탄화하나"는 CPU에서 풀면 프레임마다 순회 비용이 든다. 피벗을 GPU 텍스처로 올려 셰이더가 직접 룩업하면, 광원 수·캐릭터 수와 무관하게 상수 비용이 된다.',
        arch: null
    },
    // ══════════════════════════════════════
    // 문서 기반 종합 반영 — Project
    // ══════════════════════════════════════
    {
        id: 'vcam-arkit',
        domains: ['ta', 'engine'],
        tag: 'Camera',
        title: '아이폰 6대를 가상 카메라로',
        problem: '감독이 실제 카메라처럼 손으로 들고, 6대를 동시에 쓰고 싶어 했다.',
        solution: '아이폰의 움직임을 가상 카메라에 연결하고 조준 방식 3가지를 만들었다. 영상 전송 부하로 접고, 모캡 신호를 받는 2세대로 바꿨다.',
        image: 'card-vcam'
    },
    {
        id: 'mosaic-ndi',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: 'DNABLE — 카메라 30대를 단일 NDI로: Mosaic 라운드로빈 컴포지터',
        problem: '방송 감독이 30대 카메라를 한 화면으로 모니터링하려면, 30개를 개별 캡처·인코딩하는 순간 GPU와 네트워크가 무너진다.',
        solution: '처음에는 Mosaic 컴포지터가 30대를 6×5 그리드(셀당 320×216 = 1920×1080)로 합성해 단일 NDI 스트림으로 송출했다. 매 프레임 5개 소스만 라운드로빈으로 갱신(소스마다 6프레임에 한 번)해 캡처 부하를 분산했다. 채널별 색상 오버레이로 식별하고, 칸을 넘는 카메라는 페이지로 넘긴다. 지금은 송출 화면과 다음 화면을 크게 두고 나머지를 작은 칸으로 보여 주는 멀티뷰로 바꿨고, 큰 두 칸은 매 프레임 갱신한다.',
        insight: '모니터링은 매 프레임 모든 소스가 최신일 필요가 없다. 라운드로빈으로 프레임당 일부만 갱신하면, 사람 눈에는 충분히 실시간이면서 인코딩 비용은 소스 수에 비례하지 않게 된다.',
        arch: `30 Cameras → Mosaic Compositor
├── 6×5 Grid (320×180 cell = 1920×1080)
├── Round-Robin: 5 sources/frame (소스마다 6프레임에 한 번)
├── Channel Overlay: 채널별 색상 식별
├── Paging: 30대 초과 시 페이지 전환
└── 단일 NDI 출력 (초기 구성)`
    },
    {
        id: 'prop-variation-csv',
        domains: ['ta', 'pipeline'],
        tag: 'Tool',
        title: 'DNABLE — CSV로 굴리는 프롭 배리에이션 2계층 DataTable',
        problem: '소품 하나에 색·재질·형태 배리에이션이 수십 개씩 붙는다. 이걸 전부 개별 에셋으로 만들면 관리 불가능하고, 아티스트가 언리얼 에디터에서 매번 손으로 세팅하는 것도 비현실적.',
        solution: '2계층 DataTable 설계 — 마스터(프롭 카탈로그: 기본 메시·배리에이션 테이블 참조·PCG 가중치)와 개별(배리에이션별: 메시·머티리얼·아웃라인·스케일·오프셋·가중치). 이 가운데 배리에이션별 DataTable과 메시·머티리얼·아웃라인 적용, BeginPlay 가중치 랜덤 선택까지 구현했다. 마스터 카탈로그, CSV 임포트 툴, PCG 스캐터, OSC 실시간 교체는 설계까지만 했다.',
        insight: '아티스트가 언리얼 에디터를 열지 않고 CSV만 고치게 하면 입력 부담을 줄일 수 있다고 보고 설계했다. 2계층(카탈로그+배리에이션)으로 나누면 프롭 종류와 배리에이션이 독립적으로 늘어난다.',
        arch: `DT_Prop_Master (카탈로그)
├── DisplayName, Category, DefaultMesh
├── VariationTable ref, VariationCount
└── PCG: Weight, Tags, Min/MaxScale, AttachBone
        │
DT_Prop_<Item> (개별 배리에이션)
├── V00/V01/… : Mesh, Materials[], Outline[]
├── ScaleOverride, Offset, Weight
        │
구현: 배리에이션 적용 · BeginPlay 가중치 랜덤
설계: 마스터 카탈로그 · CSV 임포트 툴 · PCG 스캐터 · OSC 실시간 교체`
    },
    {
        id: 'output-profile',
        domains: ['engine', 'backend'],
        tag: 'Broadcast',
        title: 'DNABLE — 채널마다 해상도·포맷·감마가 다른 Output Profile',
        problem: 'SDI는 Rec.709 YUV, 디스플레이는 RGB 패스스루, 유튜브 쇼츠는 9:16 세로 — 방송 출력 채널마다 요구 해상도·픽셀 포맷·감마가 전부 다른데, 하나의 렌더 설정으로는 대응할 수 없다.',
        solution: '채널별 독립 Output Profile — 해상도(HD/QHD/UHD/DCI4K) × 픽셀포맷(RGBA16f HDR / 10bit / 8bit) × 출력종류(SDI_YUV / Display_RGB / NDI_RGB) × 감마모드. SceneCapture가 카메라의 노출·컬러그레이딩·필름커브·비네트를 미러링하고, 프로파일 변경 시 렌더타깃을 자동 재생성(활성 채널 정지→재생성→재시작). 포탈 모드는 전 카메라 롤 +90°로 세로 쇼츠 출력.',
        insight: '방송 출력은 "하나 만들어 여러 곳에 보내기"가 아니라 "채널마다 다른 규격으로 인코딩하기"다. 채널을 독립 프로파일로 분리하면 SDI·모니터·NDI를 동시에, 각자의 정확한 규격으로 뽑을 수 있다. 세로 쇼츠는 모든 카메라를 함께 돌리는 방식이라 가로 방송과 동시에 내보내지는 않는다.',
        arch: null
    },
    // ══════════════════════════════════════
    // 문서 기반 종합 반영 — DCC / Pipeline
    // ══════════════════════════════════════
    {
        id: 'material-chain',
        domains: ['ta', 'pipeline'],
        tag: 'Pipeline',
        title: '3-체인 에셋 아키텍처 — 재사용은 최대로, 얽힘은 제로로',
        problem: '텍스처→머티리얼→메시로 이어지는 에셋 체인을 자유롭게 공유하게 두면, 배경 에셋이 캐릭터 텍스처를 참조하는 식의 순환·교차 참조가 생겨 유지보수가 지옥이 된다.',
        solution: '3가지 공유 패턴을 명시적으로 설계 — Independent(1:1:1 전용 소유), Share(하나의 MI를 여러 메시가 참조하는 1:N), Mixed(둘의 혼재). `Share##`를 에셋 타입별 네임스페이스로 스코핑(텍스처 Share01 ≠ 머티리얼 Share01)하고, 공유 범위를 에셋 경계(캐릭터/프롭/배경) 안으로 가둬 교차 참조를 원천 차단. drawio 다이어그램으로 각 패턴의 토폴로지를 시각화. 이 체인 규칙과 다이어그램은 팀 동료가 작성한 에셋 제작 규약이고, 나는 이후 규약 문서를 실제 운영에 맞게 고치고 이름 검사 도구를 맞추는 일을 했다.',
        insight: '재사용과 결합도는 상충한다. 공유를 금지하면 중복이, 방치하면 스파게티가 생긴다. 답은 "공유하되 경계를 넘지 않는" 네임스페이스 규칙 — `Share##`가 관계를 선언하되 에셋 경계를 벗어나지 못하게 하는 것이다.',
        arch: `3-Chain Patterns (BG/CH/Prop)
├── Independent (1:1:1)
│     T_..._Lamp_DIF → MI_..._Lamp → SM_..._Lamp
├── Share (1:N)
│     MI_..._Share01 ← Chair, Desk 공유
└── Mixed (혼재, 多대多 허용)
      T_Share02 ← 공유 MI + 독립 MI 양쪽
Share## = 에셋 타입별 네임스페이스 (경계 밖 참조 금지)`
    },
    {
        id: 'filesystem-db',
        domains: ['backend', 'pipeline'],
        tag: 'DevOps',
        title: '파일시스템이 곧 데이터베이스 — DB가 죽어도 이력은 산다',
        problem: '에셋 버전·리테이크 이력을 메타데이터 DB에 의존하면, DB가 손상되거나 마이그레이션 실패 시 프로젝트 전체의 작업 이력이 날아간다.',
        solution: '디렉토리 구조 자체를 권위 있는 진실로 삼는 설계 — `Revision/vXXX/`에 검사를 통과한 제출을 모두, `Publish/vXXX/`에 승인 버전만(불변·가산). DCC 파일명에는 버전 토큰을 넣지 않고 디렉토리 카운터가 계보를 관리. 리깅만 예외로 UE `Rig/v00x/`가 퍼블리시 버전을 추종(스켈레탈 에셋은 버전 바인딩이 필요하므로).',
        insight: '메타데이터는 유실되지만 파일시스템은 남는다. 버전·승인·리테이크를 디렉토리 구조로 인코딩하면, DB 없이도 제출과 승인 버전의 이력이 남는다. 다만 폴더만 보고 완료로 올리면 컨펌을 건너뛰는 일이 생겨, 지금 진행 중인 작업의 완료는 사람의 컨펌 승인으로만 정한다.',
        arch: `Asset/Category/Name/Variation/Discipline/
├── Revision/
│     ├── v001  (첫 제출)
│     ├── v002  (리테이크 재제출)
│     └── v003  … 모든 시도 = KPI 이력
└── Publish/
      └── vXXX  (승인본만, 불변·가산)
DCC 파일명: 버전 토큰 없음 (디렉토리가 계보 관리)
예외: Rig/v00x/ 만 퍼블리시 버전 추종`
    },
    {
        id: 'task-state-machine',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '9-state 태스크 머신 — 퀄리티와 일정의 결재권을 분리하다',
        problem: '작업 승인 워크플로우에서 일정 압박이 퀄리티 게이팅을 무너뜨리는 일이 반복됐다. PM이 "일단 통과"를 강제하면 검수가 형식화된다.',
        solution: '팀 작업 규정에 9개 상태(Assign→WIP→Pending→Confirm→Final, +Retake/OnHold/Postpone/Cancel)와 결재권 분리를 정했다. 퀄리티 컨펌은 디렉터, 일정 컨펌은 PD가 맡고 PM은 Final을 강제할 수 없다. 앞 공정이 다음 공정을 열어 주는 규칙과 리테이크 이력(횟수·주체·사유)을 남기는 규칙도 담았다. 나는 에셋 목록의 상태를 이 규정에 맞추고, 완료는 컨펌 승인으로만 되게 했다. 제작관리 웹의 상태 전이는 팀원이 만들었고, 지금은 상태 이름과 컨펌 단계를 현장에 맞게 바꿔 쓴다.',
        insight: '"공간에 없는 결정은 인정되지 않는다" — 문화가 아니라 시스템으로 권한을 강제해야 일정 압박이 퀄리티를 침범하지 못한다. 상태 머신과 결재권 분리가 그 강제 장치다.',
        arch: `Assign → WIP → Pending(검증) → Confirm → Final
                          ↑            │
                      (재검증)      Retake → WIP
결재권 분리
├── 퀄리티 컨펌 → Art Director / Director
├── 일정 컨펌   → PD (포맷 검증만)
└── PM: Final 강제 불가 (연결·중재만)
Lock/Unlock: 상류가 하류를 열어줌 (재작업 폭포 차단)`
    },
    // ══════════════════════════════════════
    // 문서 기반 종합 반영 — Setup
    // ══════════════════════════════════════
    {
        id: 'pipeline-orchestration',
        domains: ['pipeline', 'backend'],
        tag: 'DevOps',
        title: 'StudioSetup — 10단계 역할 라우팅 + 재개형 빌드 오케스트레이션',
        problem: '엔진 개발자·캐릭터·레벨·뷰어 4개 역할이 각자 다른 도구·저장소·빌드 절차를 필요로 하는데, 신규 인원이 환경을 세팅하다 중간에 실패하면 처음부터 다시 해야 했다.',
        solution: '00~10 단계 파이프라인을 역할별로 라우팅 — winget으로 사전 도구 자동 설치, 레지스트리 엔진 연결. 다른 역할로 받은 폴더가 남아 있으면 자동으로 지우지 않고 멈춘 뒤 무엇을 정리할지 안내. 엔진 빌드는 3-phase(Setup→GenerateProjectFiles→Build) 체크포인트로 중단 지점부터 재개(1~3시간 빌드를 처음부터 다시 안 함). 실패 시 `<FAILED step=01 idx=2 total=8>` 마커를 파싱해 "관리자 권한으로 재실행" 같은 다음 행동을 UI에 주입.',
        insight: '긴 셋업의 스트레스는 "어디서 실패했고 뭘 해야 하는지 모름"에서 온다. 체크포인트로 재개 가능하게 하고, 실패마다 다음 행동을 명시하면, 셋업이 도박이 아니라 절차가 된다.',
        arch: `Developer : 00→01→02→03→04→05→06→09 (Git+Build)
Artist    : 00a→10→05→06s (SVN+Prebuilt)
       │
Prereq: winget 자동설치 · 레지스트리 엔진연결
Build : Setup→GenProjectFiles→Build (3-phase 체크포인트)
        └ 중단 시 checkpoint.json 에서 재개
Fail  : <FAILED step=… idx=…> 파싱 → 다음행동 주입`
    },
    {
        id: 'rbac-dashboard',
        domains: ['backend', 'frontend'],
        tag: 'Tool',
        title: '할 수 없는 일은 버튼부터 막는다',
        problem: '실수로 개발자 전용 작업을 돌리거나 같은 작업을 두 번 실행할 수 있었다.',
        solution: '역할별로 실행할 수 있는 작업을 정하고, 중복 실행은 거절하고 기록한다.',
        image: 'card-rbac'
    },
    // ══════════════════════════════════════
    // 문서 기반 종합 반영 — AI / Tool
    // ══════════════════════════════════════
    {
        id: 'knowledge-harness',
        domains: ['pipeline', 'ai'],
        tag: 'Pipeline',
        title: '자가 유지되는 지식 하네스 — 피드백이 규칙이 되고 문서가 스스로 갱신되는',
        problem: 'AI로 대규모 코드베이스를 개발하면, 같은 교정을 반복해서 알려줘야 하고 185개 문서·수백 개 클래스의 인덱스는 금세 낡는다. 지식이 사람 머릿속에만 있으면 확장되지 않는다.',
        solution: '피드백을 신뢰도로 축적하는 루프 — 사용자 교정/확인을 카테고리별(엔진/렌더링/파이프라인/워크플로) 엔트리로 쌓고, 1/5→5/5로 신뢰도가 오르면 사람이 확인한 뒤 CLAUDE.md 규칙으로 승격. 동시에 당시 185개 문서의 색인과 클래스 목록 문서를 스크립트로 만들었다. 색인은 작업 마무리 절차에서 다시 만들고, 클래스 목록은 클래스가 바뀌면 스크립트를 다시 돌려 갱신한다. 한 번 고쳐 준 내용은 기록으로 남아 다음 작업에 쓰이고, 규칙으로 올리는 것은 사람이 정한다.',
        insight: 'AI 개발의 진짜 자산은 생성된 코드가 아니라 "축적되는 규칙과 최신 상태의 지식 베이스"다. 피드백이 확인을 거쳐 규칙이 되고 문서를 스크립트로 다시 만들 수 있으면, 하네스가 쓸수록 나아진다.',
        arch: `Feedback Loop
사용자 교정/확인 → 카테고리 엔트리(신뢰도 1/5)
   → 반복 확인 → 3/5 (검증자 명단) → 5/5
   → 사람 확인 → CLAUDE.md 규칙 승격
Living Docs
├── 문서 색인 자동 생성 (당시 185개)
└── 소스 스캔 → 클래스 목록 문서 자동 생성
결과: 코드와 함께 스스로 갱신되는 지식 베이스`
    },
    {
        id: 'appsscript-actionlist',
        domains: ['backend', 'pipeline'],
        tag: 'Tool',
        title: '"액션 리스트" 시트 엔진 — 해결되면 스스로 사라지는 검증 현황',
        problem: '팀 에셋 검증 위반을 스프레드시트로 관리하면, 해결된 항목이 계속 쌓여 "지금 봐야 할 게 뭔지"가 묻힌다. 사람이 수동으로 지우면 또 실수한다.',
        solution: 'Apps Script 멀티파일 웹앱(코어 웹훅·카탈로그·태스크·공통 헬퍼)을 clasp로 GitHub Actions 자동 배포했다. 검증 소스가 현재 위반 목록을 POST하면 방(카테고리)별 스프레드시트를 자동 생성/갱신하고, 해결된 항목은 다음 동기화 때 행에서 자동 소멸하게 했다(액션 리스트 패러다임). 헤더 고정·방별 라우팅·익명 POST도 지원했다. 이후 채팅 알림과 작업 데이터베이스가 같은 역할을 하게 되어 시트는 폐기했다.',
        insight: '현황판은 "쌓이는 로그"가 아니라 "지금 할 일 목록"이어야 한다. 해결된 항목이 스스로 사라지게 만들면, 시트를 여는 순간 남은 위반만 보인다 — 관리 비용이 0으로 수렴한다.',
        arch: null
    },
    // ── DCC 플러그인 개발 (Pipeline TD) ──
    {
        id: 'dcc-plugins',
        domains: ['ta', 'pipeline'],
        tag: 'Tool',
        title: 'DCC 전 툴을 잇는 커스텀 플러그인 — MotionBuilder·Substance·Maya·Unreal',
        problem: '모캡·서페이싱·모델링·엔진이 각각 다른 DCC 툴을 쓰는데, 툴 사이 데이터가 수작업으로 오가면 실수와 병목이 생긴다. 상용 플러그인은 스튜디오 고유 SOP에 맞지 않는다.',
        solution: '각 DCC 툴에 맞는 커스텀 플러그인을 직접 제작해 파이프라인을 관통시켰다 — MotionBuilder Python 플러그인(리타겟 세션 자동화: 장치 연결 → characterize → fbx import → retarget → 발 각도 조정), Substance Painter 플러그인(엔진 톤매퍼와 매칭되는 리니어 뷰포트 프리뷰 + 얼굴 그림자 마스크 익스포트), Maya 툴(네이밍·유닛·피벗 SOP 검증 + 배치 익스포트), Unreal Python 캐릭터 배치 리임포트와 LiveLink 본 트랜스폼 진단 리스너(둘 다 한동안 쓰고 지금은 정리함). 각 플러그인이 스튜디오 SOP를 코드로 강제한다.',
        insight: '파이프라인 TD의 핵심은 "아티스트가 규칙을 외우지 않아도 되게" 만드는 것이다. 각 DCC 툴 안에 플러그인을 심어 SOP를 자동 검증·자동 변환하면, 툴 경계를 넘는 데이터가 사람 손을 거치지 않는다 — 그게 플러그인을 사서 쓰지 않고 직접 만드는 이유다.',
        arch: `Cross-Tool Plugin Layer (직접 제작)
├── MotionBuilder (Python)
│     리타겟 세션: 장치 연결 → characterize → fbx import → retarget
├── Substance Painter (Plugin)
│     엔진 톤매퍼 매칭 리니어 프리뷰 + 얼굴 그림자 마스크 익스포트
├── Maya (Tool)
│     네이밍·유닛·피벗 SOP 검증 + 배치 익스포트
└── Unreal (Python)
      캐릭터 배치 리임포트 + LiveLink 본 진단 리스너 (한동안 사용, 지금은 정리)
            │
      모든 플러그인이 SOP를 코드로 강제 → 툴 경계 무손실`
    },
    {
        id: 'preview-bus-switching',
        domains: ['frontend', 'engine'],
        tag: 'Broadcast',
        title: '"누르면 곧 송출"을 없앤 원웨이 스위칭 — PVW 경유 CUT 버스',
        problem: '물리 컨트롤러의 카메라 키가 채널 소스를 직접 바꾸고 있었다. 즉 키 하나를 잘못 누르면 그 순간 방송 화면이 바뀐다. 게다가 탈리(적/녹) 표시를 소스별 플래그로 관리해 메인/백업 두 대가 서로의 잔상을 지우지 못하고 두 곳이 동시에 켜지는 일이 있었다.',
        solution: '카메라 키를 PVW(프리뷰) arm 전용으로 바꾸고, 송출은 CUT 키 하나만 담당하게 했다. 빈 PVW 상태에서는 CUT을 거부한다. FTB가 없는 구성이라 화면을 끊는 BLACK도 예외로 두지 않고 똑같이 PVW에 올린 뒤 CUT으로 내보낸다 — 무엇이 나갈지 멀티뷰에서 확인하고 누르게 된다. 탈리는 플래그가 아니라 정체(identity) 피드백으로 재설계했다: 버스가 현재 프로그램/프리뷰 소스 ID를 방송하면 각 키가 자기 ID와 비교해 색을 정한다. 키별 구독을 없애고 전역 1회 구독 + 전체 리페인트로 잔상을 원천 차단.',
        insight: '오조작을 줄이는 방법은 경고를 붙이는 게 아니라 "누름 = 송출"이라는 경로 자체를 제거하는 것이다. 그리고 상태 표시는 각 클라이언트가 켜고 끄는 플래그가 아니라 "지금 나가는 건 누구인가" 하나를 받아 각자 자기와 비교하게 해야, PC가 몇 대든 표시가 갈라지지 않는다.',
        arch: `One-Way Switching Bus
Camera Key ─┐
BLACK Key  ─┼─→ /bus/pvw/source  (arm only)
Preset Key ─┘         │
                      ▼
                 [ PVW armed? ] ──no──→ CUT 거부
                      │yes
                      ▼
                 CUT Key ──→ /bus/program/take
                      │
                      ▼
        bus/{program|preview}/source  (identity broadcast)
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
   Key.id == program ? RED     Key.id == preview ? GREEN
   (전역 1회 구독 → 전체 리페인트)`
    },
    {
        id: 'watchdog-crash-loop',
        domains: ['frontend', 'engine'],
        tag: 'Broadcast',
        title: '40초마다 죽는 플러그인 — 워치독이 죽인 부팅 워밍업',
        problem: '방송 컨트롤러 플러그인이 약 40초마다 강제 종료 → 재시작을 무한 반복했다. 현장에서 관측되는 증상은 "모든 버튼이 계속 깜박인다"뿐이었다.',
        solution: '부팅 시 실행하던 스위처 클라이언트 워밍업이 원인이었다. 스위처 라이브러리를 단일 스레드 모드로 돌리는 상태에서 4K 스위처가 초기 미디어풀·오디오·매크로 상태를 한꺼번에 덤프하면, 그 파싱이 메인 스레드에서 이벤트 루프를 40초가량 막는다. 컨트롤러 런타임의 30초 워치독은 이를 "응답 없음"으로 보고 프로세스를 죽이고, 재시작하면 같은 워밍업이 다시 발화해 사이클이 닫힌다. 스위처 클라이언트는 원래 lazy 싱글턴이라 워밍업 호출만 걷어내면 첫 캡처 시점에 1초 지연 한 번으로 알아서 연결된다. 카메라·OSC·피드백 액션은 스위처와 무관해 영향이 없다.',
        insight: '워치독이 있는 런타임에서 "미리 데워두기"는 최적화가 아니라 자살 버튼이 될 수 있다. 블로킹 파싱을 감춘 초기화를 부팅 경로에 올리면, 느려지는 게 아니라 아예 살아남지 못한다. 근본 해법(별도 프로세스 분리)을 넣기 전까지는 지연 1초를 받아들이는 lazy 초기화가 옳은 선택이었다.',
        arch: `Crash Cycle
boot → warmSwitcherClient()
        └→ switcher state dump (mediapool/audio/macro)
             └→ single-thread parse ≈ 40s block
                  └→ runtime watchdog (30s) → SIGKILL
                       └→ restart → (same boot path) ↺

Fix
boot → (no warm-up)
first capture press → lazy singleton connect (~1s, once)
camera / OSC / feedback → switcher-independent`
    },
    {
        id: 'button-action-library',
        domains: ['frontend', 'engine'],
        tag: 'Broadcast',
        title: '물리 버튼 액션 라이브러리 — 이름으로 부르는 포즈, 자동 미러 fan-out',
        problem: '방송 중 필요한 조작이 카메라 전환을 넘어 계속 늘어났다(포즈 회전·액세서리·라디오·프리셋·시퀀스·슬라이드·자료 화면). 액션을 늘릴수록 두 가지가 걸렸다 — ① 엔진 쪽 배열 인덱스로 버튼을 지정하면 배열 순서가 바뀔 때마다 버튼이 통째로 어긋나고, ② 메인/백업 인스턴스를 함께 제어하려면 외부 브리지 소프트웨어가 필요했다.',
        solution: '액션 계층을 정리했다. 회전 액션은 인덱스가 아니라 포즈 **이름**으로 지정해 엔진의 포즈 배열 순서가 바뀌어도 버튼이 틀어지지 않게 했다. 액세서리처럼 월드 액터로 주소지정할 수 없는 대상은 캐릭터+슬롯 주소 체계를 따로 뒀다. 상태가 없는 액션(지정 포즈/다음 포즈/상대 회전/라디오 튜닝)은 stateless로 유지해 멀티액션에 안전하게 섞이고, 연속 회전처럼 상태가 있는 것만 피드백을 구독한다. 전송단은 sendOSC 하나로 모으고 primary 전송 뒤 세컨더리 대상들에게 같은 포트로 미러 UDP를 보내는 fan-out을 넣어, 외부 브리지 없이 플러그인만으로 멀티 서버를 제어한다. 세컨더리 실패는 로그만 남기고 primary를 막지 않는다. 카메라 소스 이름 목록도 별도 파일을 없애고 프리셋 JSON 하나(schemaVersion 3)에서 읽어 버튼 라벨과 설정 패널이 같은 진실을 본다.',
        insight: '버튼은 "몇 번째"가 아니라 "무엇"을 눌러야 오래 간다. 인덱스 주소지정은 만드는 순간이 가장 편하고 그 뒤로는 계속 비용이 된다. 그리고 fan-out은 전송 함수 한 곳에만 넣으면 기존 액션 전부가 공짜로 미러링된다 — 액션마다 미러 로직을 복사했으면 액션이 늘 때마다 누락이 생겼을 것이다.',
        arch: `Action Layer
├── stateless (multi-action safe)
│   ├── pose by NAME  ← 배열 순서 변경에 불변
│   ├── next pose / relative turn
│   ├── radio tune (index | name | next | random)
│   └── accessory toggle (character + slot 주소)
└── stateful (feedback 구독)
    └── continuous spin, preview/program tally

Transport
sendOSC(addr, args)
 ├── primary host:port  (action settings)
 └── secondary hosts[]  ← 미러 UDP (실패는 로그만)
      ⇒ 기존 컨비니언스 함수 전부 자동 미러

Source of truth
preset.json (schemaVersion 3)
 ├── cameras[]  → 프리셋 저장/불러오기
 └── sources[]  → 버튼 라벨 · 설정 패널 목록 (FreeCam 포함)`
    },
    {
        id: 'notify-fatigue-redesign',
        domains: ['pipeline', 'backend'],
        tag: 'DevOps',
        title: '알림 피로도 재설계 — 제외목록 대신 상태를 축으로',
        problem: '무인 검증 알림이 매일 같은 목록을 재탕했다. 한쪽은 아직 시작조차 안 한 공정을 "디렉토리 없음" 위반으로 매일 울렸고(16건 + 리마인더 15행), 다른 한쪽은 이미 폐기·보류된 작업의 위반이 매일 미해결 목록에 다시 올라왔다. 알림이 많아지면 사람들은 전부를 무시하기 시작한다 — 진짜 위반까지 같이 묻힌다.',
        solution: '알림 쪽에 제외목록을 두는 대신 두 축을 바로잡았다. ① 특정 공정은 애초에 제작 단계의 산출물이 아니라 후속 작업이 시작될 때 비로소 생기는 일이므로, 비어 있는 것이 정상 상태다 — 필수에서 선택으로 내리고 작업 자동 생성에서 제외해 "위반"이 아니라 "아직 배정되지 않은 일"로 다뤘다. 알림원이 스캐너와 리마인더 둘이라 양쪽 미러를 함께 껐고, 세 미러(파이썬·PHP·워크플로 JSON)를 한 테스트가 같이 검증해 한쪽만 바뀌면 실패하게 했다. ② 보류·폐기 작업의 위반은 작업 상태를 그대로 축으로 삼아 일일 알림·에스컬레이션에서 빼고 주 1회 결산에만 상세를 싣는다. 판정 단위가 에셋×변형이라 위반 메시지 머리의 변형 경로를 떼어 작업목록과 대조하고, 실재하는 변형일 때만 강등한다(오탐으로 알림이 꺼지지 않게). 조회가 실패하면 전건 활성으로 폴백해 알림이 조용히 죽지 않는다. 이후 작업목록을 새 데이터베이스로 옮겼는데 이 조회는 아직 옛 목록을 읽어, 새로 보류한 작업까지 반영하도록 조회 경로를 바꾸는 일이 남아 있다.',
        insight: '알림을 줄이려고 알림 쪽에 예외 목록을 만들면 진실이 두 개가 된다. 줄여야 할 것은 알림이 아니라 "위반의 정의"다 — 공정이 언제 생기는 일인지, 그 작업이 지금 살아 있는지를 원래 상태값으로 판정하면 예외 목록 없이도 조용해지고, 상태를 되돌리면 경과일이 끊기지 않고 그대로 이어진다.',
        arch: `Before — 알림 축이 없음
NAS scan ─┐
reminder ─┴→ 매일 같은 미해결 목록 (보류·폐기·미착수 전부 포함)

After — 상태가 곧 축
공정 정의: required → optional (on-demand)
   └ 폴더는 계속 생성, 내용이 생기면 포맷 검증 그대로
작업 상태: 보류 / 폐기 추가
   ├─ 일일 알림 · 에스컬레이션 · 주간 통계 → 제외 (요약줄 카운트만)
   └─ 주 1회 결산 → 상세 (보류만 남은 방도 주간엔 깨움)
판정 단위: 에셋 × 변형
   └ 위반 메시지 → 변형 경로 분리 → 작업목록 대조 → 실재할 때만 강등
조회 실패 → 전건 활성 폴백 (알림이 조용히 죽지 않게)`
    },
    {
        id: 'release-artifact-parity',
        domains: ['pipeline', 'backend'],
        tag: 'Delivery',
        title: '내 PC에서만 되는 배포를 없애다',
        problem: '새 PC에서는 첫 실행이 늘 실패했지만 개발 PC에서는 재현되지 않았다.',
        solution: '배포 묶음을 하나로 통일하고, 필수 파일이 다르면 배포를 멈추게 했다.',
        image: 'card-release-parity'
    },
    {
        id: 'conf-safe-write',
        domains: ['backend', 'pipeline'],
        tag: 'DevOps',
        title: '가입 한 번이 전원을 잠그지 않게',
        problem: '계정 등록 중 파일을 잘못 읽으면 팀 전원의 접속이 끊길 수 있었다.',
        solution: '쓰기 전에 기존 계정과 권한이 모두 남았는지 비교하고, 하나라도 없으면 멈춘다.',
        image: 'card-safe-write'
    },
    // ══════════════════════════════════════
    // 개발내용 최신화 (소스 v1.74.2) — 렌더 전송·검증 / 하네스 확장
    // ══════════════════════════════════════
    {
        id: 'render-hub-direct',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '수 GB 렌더를 작업자 PC에서 렌더 PC로 바로',
        problem: '렌더를 VPN과 NAS로 거쳐 보내느라 느렸고, 끊기면 처음부터 다시였다.',
        solution: '두 PC를 직접 잇고 이어 올리기, 이름과 버전 정리, 권한과 기록까지 허브가 맡게 했다.',
        image: 'card-render-hub'
    },
    {
        id: 'render-verify-states',
        domains: ['pipeline', 'backend'],
        tag: 'Pipeline',
        title: '검증을 통과한 렌더만 검토한다',
        problem: '반쯤 쓰이거나 프레임이 빠진 영상이 그대로 검토자에게 갔다.',
        solution: '팀이 함께 만든 렌더 프로그램에서 검증 규칙과 자동 업데이트를 맡았다.',
        image: 'card-render-verify'
    },
    {
        id: 'render-share-asymmetric-route',
        domains: ['backend', 'pipeline'],
        tag: 'Networking',
        title: '응답이 다른 길로 새던 연결 문제',
        problem: '서버와 렌더 PC가 한 번도 연결되지 않아 렌더가 화면에 나오지 않았다.',
        solution: '오가는 경로를 맞추고, 주소가 바뀌면 렌더 PC가 알리고 서버가 다시 연결한다.',
        image: 'card-asymmetric'
    },
    {
        id: 'role-aware-harness',
        domains: ['pipeline', 'ai'],
        tag: 'Pipeline',
        title: '아티스트도 안전하게 쓰는 AI 도구',
        problem: '아티스트의 요청에 AI가 코드까지 고칠 수 있었다.',
        solution: '아티스트의 AI는 문서만 고친다. 코드 문제는 근거를 붙여 개발자에게 넘긴다.',
        image: 'card-role-harness'
    },
    {
        id: 'handoff-system',
        domains: ['pipeline', 'ai'],
        tag: 'Pipeline',
        title: '못 끝낸 작업은 폐기 말고 인계 — 저장소가 정본인 Handoff 체계',
        problem: 'AI 세션 단위로 일하다 보니, 일정에 밀려 멈춘 작업의 맥락이 세션 메모리와 사람 머릿속에만 남았다. 다른 사람이 이어받으면 이미 버린 대안을 다시 시도하고 같은 버그를 다시 밟았다. 결국 반쯤 된 작업은 폐기되곤 했다.',
        solution: '작업 폴더 README 첫 줄의 마커(작업명·상태·갱신일·책임자)로 인계 문서를 규약화했다. 정본은 메모리가 아니라 저장소다. 인계 명령은 템플릿으로 문서를 만들어 "<폴더> 문서 보고 이어서" 한마디로 재개되게 하고, 템플릿의 최우선 칸은 "고민 기록"(시도·판단 근거·버린 대안·막힌 점 — 지우지 않고 쌓는다)이다. 할 일 명령은 스캐너로 열린 인계 문서의 다음 작업·미완 체크리스트를 모아 고르게 하고, 고민 기록이 없으면 경고한다. 세션 시작 훅은 진행 중 인계 목록을 주입하고, 프롬프트 훅은 중단 신호("시간상", "여기까지 하자")와 재개 신호를 감지해 절차로 잇는다. 상태값과 겹치는 단어는 작업 맥락과 묶일 때만 반응하게 해 오탐을 줄였다. 단계마다 문서와 커밋을 남기고, 최초 작성자·마지막 인수자는 git 이력에서 자동 표기한다. 첫 적용 대상이던 렌더 리뷰 작업은 실제로 화면 파트를 팀원이 이 문서로 이어받아 진행했다.',
        insight: '인계 문서에서 가장 값진 건 현황이 아니라 고민의 흔적이다. "무엇을 했다"는 코드가 말해주지만 "왜 저건 안 했는가"는 기록하지 않으면 사라지고, 다음 사람이 그 비용을 다시 낸다.',
        arch: `Handoff (정본 = 저장소)
작업 폴더 README 1행 마커
  <!-- HANDOFF: 작업 | status | updated | lead -->
  ## 고민 기록  ← 최우선 · 지우지 않고 누적

/handoff  템플릿 생성 · 갱신 → "<폴더> 문서 보고 이어서"
/todo     스캐너: 다음 작업 · ❌/⏳ · 미체크 → 골라서 재개
          고민 기록 0건 → 경고 · 작성자/인수자 = git 이력

SessionStart       active 인계 목록 주입
UserPromptSubmit   중단 신호 → /handoff · 재개 신호 → 문서 → fetch → 다음 작업
                   (상태값과 겹치는 단어는 작업 맥락과 함께일 때만)`
    },
    {
        id: 'canonical-db-cutover',
        domains: ['pipeline'],
        tag: 'Pipeline',
        title: '쓰고 있는 데이터를 단계별로 이전',
        problem: '화면, 폼, 정기 작업이 옮기는 중에도 계속 데이터를 썼다.',
        solution: '복제, 읽기, 쓰기 순서로 스위치를 나눴다. 변경 순서를 지키고, 옛 값이 새 값을 덮지 못하게 막았다.',
        image: 'card-db-cutover'
    },
    {
        id: 'blueprint-to-cpp-translator',
        domains: ['engine', 'pipeline'],
        tag: 'Tool',
        title: '노드 2만 개를 C++로 옮긴 번역기',
        problem: '손으로 옮기면 어디가 틀렸는지 알 수 없었다.',
        solution: 'C++ 초안을 만드는 번역기와 이전 전후 값을 대조하는 도구를 함께 만들었다. 번역기가 빠뜨린 부분도 이 대조로 찾았다.',
        insight: '"차이 0"은 기록이 지나간 경로에서만 참이다. 틱이 꺼진 액터는 기록 구간에 틱으로 바뀌는 값이 없어 통과했고, 에디터에서만 빠진 날씨 갱신은 이전을 마친 뒤 아티스트의 제보를 따라가다 찾았다. 검증 도구를 만들 때는 무엇을 비교하는지만큼 무엇을 비교하지 못하는지를 적어 둬야 한다.',
        arch: `Blueprint 그래프 덤프 (텍스트)
   ↓ 번역기: 노드 → C++ 초안 · 못 옮기면 TODO 로 남김
C++ 부모 클래스   변수 · 함수 · 이벤트
   ↑ 상속
얇은 BP 자식      에셋 참조 · 기본값 (레벨 참조 유지)

검증 루프 (묶음마다)
  이전 전 기록 (최대 28종) → 이전 → 다시 기록 → 값 단위 대조
  구성 19종 · 틱 9종

호환  이름 바뀐 변수 → 리다이렉트 + 시퀀스 별칭 897개`,
        image: 'card-bp-translator'
    },
    {
        id: 'chat-calendar-bot',
        domains: ['backend', 'pipeline'],
        tag: 'Tool',
        title: '채팅방에 쓰던 대로 쓰면 캘린더에 등록된다 — 휴가·회의실 봇',
        problem: '휴가와 회의실 예약을 채팅방 글로 알리는 습관이 자리 잡아 있었지만 캘린더에는 남지 않아 겹침과 누락을 사람이 챙겼다.',
        solution: '입력 창구를 새로 만들지 않고 채팅방 글을 읽어 캘린더에 등록하고 답글로 결과를 알린다. 글을 고치면 일정이 바뀌고, 지우면 일정도 지워진다. 회의실은 겹치는 예약을 바로 알려 준다.',
        insight: '실제 글은 예상보다 다양했다. 시각 바로 뒤에 온 회의 이름의 첫 글자를 "반(30분)"으로 읽고, 안내문의 예시를 휴가로 등록했다. 글 전체에서 단어를 골라 조합하지 않고 줄 단위로 해석하게 바꾸고, 반영 전에 기존 글로 결과 차이를 먼저 확인했다.',
        arch: `채팅방 글 ──주기 조회──► 줄 단위 해석 ──► 캘린더
  휴가 10분 · 회의실 1분        │
                               └ 글 ID ↔ 일정 ID 대응표
글 작성 → 등록 / 수정 → 변경 / 삭제 → 일정 삭제
결과는 원래 글의 답글로 알림`
    },
    {
        id: 'docs-link-graph',
        domains: ['pipeline'],
        tag: 'Pipeline',
        title: '문서 281개를 하나의 그래프로 — 끊긴 참조를 찾아 알리는 장치',
        problem: '저장소 3개의 문서가 서로를 가리키는데, 폴더를 옮길 때마다 조용히 끊겼다. 링크 검사는 "이상 없음"이었지만 문서 대부분이 링크가 아닌 코드 표기 경로로 서로를 가리켜 검사에서 빠져 있었다.',
        solution: '세 저장소를 한 그래프로 읽는 검사기를 만들어 끊긴 참조·모호한 경로·고아 문서를 약 1초에 찾는다. 당시 끊김 37건과 고아 문서를 0으로 만들고, 문서를 편집한 직후 알려 주는 훅과 테스트를 붙였다. 이후 다시 생긴 끊김도 색인을 만들 때마다 숫자로 드러난다.',
        insight: '"검사 통과"는 검사한 범위만 말해 준다. AI가 문서를 읽고 일하는 환경에서 끊긴 경로는 불편이 아니라 잘못된 작업의 원인이 된다.',
        arch: `저장소 3개 문서 ──► 하나의 링크 그래프 (약 1초)
  마크다운 링크 + 코드 표기 경로 + 위키 링크
      ├ 끊긴 참조   37 → 0
      ├ 모호한 경로  1 → 0
      └ 고아 문서   → 0
편집 직후 훅 알림 · 테스트로 점검 (숫자는 정리 당시 기준)`
    },
];
