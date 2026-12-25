// ============================================
// Code Popup Data — Extracted from script.js
// ============================================
export const codeData = {
    ue5: {
        label: 'UE5 Project Architecture',
        lang: 'Workflow',
        desc: 'UE5.3~5.8 기반 버추얼 프로덕션 + 실시간 방송 플랫폼 개발. 엔진 소스 수정 포함',
        code: `<span class="code-comment">// 버추얼 프로덕션 (UE 5.5)</span>
Engine Source Mod → Custom Toon Shading Model
                 → SDF Face Shadow Pipeline
                 → GranTurismo Tonemapper

<span class="code-comment">// 실시간 방송 플랫폼 (UE 5.3)</span>
NDI Send/Receive → Multi-Camera Compositor
LiveLink MoCap   → VRM Avatar Retarget
SceneCapture     → HDR + Ray Tracing Output
OSC Control      → Remote Parameter Sync

<span class="code-comment">// 공통</span>
Custom AnimGraph Nodes (IK, Spring Bone)
Pixel Streaming Infrastructure
Steam Build &amp; Distribution`
    },
    unity: {
        label: 'Seesaw — Unity Mobile App',
        lang: 'Workflow',
        desc: 'Unity 기반 크로스플랫폼 모바일 앱 개발',
        code: `<span class="code-comment">// Unity Project Pipeline</span>
Scene Management → Addressable Assets
UI Toolkit      → Responsive Layout
C# Scripts      → MVVM Architecture
Build Pipeline  → Android / iOS Export

<span class="code-comment">// 최적화</span>
Object Pooling, LOD, Occlusion Culling
Texture Compression (ASTC / ETC2)`
    },
    blueprint: {
        label: 'DNABLE — MoCap → Render Pipeline',
        lang: 'Blueprint',
        desc: 'ARKit/VICON 모캡 데이터 수신부터 최종 NDI 송출까지의 블루프린트 워크플로우',
        code: `<span class="code-comment">// Live Production Blueprint Flow</span>

[ARKit iPhone]──LiveLink──→[Face Retarget]
[VICON Suit]───LiveLink──→[Body Retarget]
                                 │
                          [VRM Character]
                                 │
                    ┌────────────┼────────────┐
                [Camera 1]  [Camera 2]  [Camera 3]
                    │            │            │
              [SceneCapture + PostProcess + DOF]
                    │            │            │
                    └────────────┼────────────┘
                          [NDI Compositor]
                                 │
                          [NDI Output]──→ OBS/vMix`
    },
    csharp: {
        label: 'DeepNestPort — Nesting Algorithm',
        lang: 'C#',
        desc: '2D 파트 네스팅(배치 최적화) 알고리즘 C# 포팅. NFP(No-Fit Polygon) 기반 최적 배치',
        code: `<span class="code-key">public</span> <span class="code-type">NestResult</span> <span class="code-fn">PlaceParts</span>(<span class="code-type">List</span>&lt;<span class="code-type">NFP</span>&gt; parts, <span class="code-type">Sheet</span> sheet) {
    <span class="code-key">foreach</span> (<span class="code-key">var</span> part <span class="code-key">in</span> parts.<span class="code-fn">OrderByDescending</span>(p =&gt; p.Area)) {
        <span class="code-type">double</span> minX = <span class="code-type">double</span>.MaxValue;
        <span class="code-type">Point</span> bestPos = <span class="code-key">null</span>;

        <span class="code-comment">// NFP 순회: 겹치지 않는 최적 위치 탐색</span>
        <span class="code-key">foreach</span> (<span class="code-key">var</span> nfp <span class="code-key">in</span> <span class="code-fn">ComputeNFPs</span>(placed, part)) {
            <span class="code-key">foreach</span> (<span class="code-key">var</span> pt <span class="code-key">in</span> nfp.Points) {
                <span class="code-key">if</span> (pt.X &lt; minX &amp;&amp; <span class="code-fn">IsInsideSheet</span>(pt, sheet)) {
                    minX = pt.X;
                    bestPos = pt;
                }
            }
        }
        <span class="code-key">if</span> (bestPos != <span class="code-key">null</span>) placed.<span class="code-fn">Add</span>(part.<span class="code-fn">Place</span>(bestPos));
    }
}`
    },
    js: {
        label: 'Portfolio — Canvas Particle System',
        lang: 'JavaScript',
        desc: '마우스 반응형 파티클 시스템. 반발 + 접선 궤도 물리, 그라디언트 연결선 실시간 렌더링',
        code: `<span class="code-fn">update</span>() {
    <span class="code-key">const</span> dx = <span class="code-key">this</span>.x - mouse.x;
    <span class="code-key">const</span> dy = <span class="code-key">this</span>.y - mouse.y;
    <span class="code-key">const</span> dist = <span class="code-type">Math</span>.<span class="code-fn">sqrt</span>(dx * dx + dy * dy);

    <span class="code-key">if</span> (dist &lt; MOUSE_RADIUS) {
        <span class="code-key">const</span> force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
        <span class="code-key">const</span> angle = <span class="code-type">Math</span>.<span class="code-fn">atan2</span>(dy, dx);
        <span class="code-comment">// 반발력 + 접선 궤도 (angle + PI/2)</span>
        <span class="code-key">this</span>.vx += <span class="code-type">Math</span>.<span class="code-fn">cos</span>(angle) * force * <span class="code-num">0.02</span>
                 + <span class="code-type">Math</span>.<span class="code-fn">cos</span>(angle + <span class="code-num">1.57</span>) * force * <span class="code-num">0.008</span>;
        <span class="code-key">this</span>.vy += <span class="code-type">Math</span>.<span class="code-fn">sin</span>(angle) * force * <span class="code-num">0.02</span>
                 + <span class="code-type">Math</span>.<span class="code-fn">sin</span>(angle + <span class="code-num">1.57</span>) * force * <span class="code-num">0.008</span>;
    }
    <span class="code-key">this</span>.vx *= <span class="code-num">0.99</span>; <span class="code-comment">// damping</span>
    <span class="code-key">this</span>.vy *= <span class="code-num">0.99</span>;
}`
    },
    dx12: {
        label: 'DNABLE — Custom Render Pipeline',
        lang: 'Workflow',
        desc: '초기 구성 — UE5 엔진 소스 수정을 통한 커스텀 렌더 파이프라인. Shading Model 추가 + Tonemapper 교체. 이후 툰은 Substrate 방식으로, 톤매퍼는 GT7 방식으로 바꿨다',
        code: `<span class="code-comment">// Engine Source Modification Pipeline</span>

ShadingCommon.ush  → SHADINGMODELID_TOON 추가
DeferredShadingCommon.ush → GBuffer Encoding
ToonShadingModel.ush → NPR/PBR 하이브리드 BxDF

<span class="code-comment">// Custom Post Process</span>
GranTurismo Tonemapper (GT Tonemap)
 ├─ P  = <span class="code-num">1.0</span>   (max brightness)
 ├─ a  = <span class="code-num">1.0</span>   (contrast)
 ├─ m  = <span class="code-num">0.22</span>  (linear section start)
 ├─ l  = <span class="code-num">0.4</span>   (linear section length)
 └─ c,b = <span class="code-num">1.33</span>, <span class="code-num">0.0</span>

<span class="code-comment">// 결과: 영화적 톤 + 셀 셰이딩 공존</span>`
    },
    lumen: {
        label: 'Virtual Production Lighting',
        lang: 'Workflow',
        desc: 'Lumen GI + Hardware Ray Tracing 조합으로 실시간 가상 프로덕션 라이팅 구현',
        code: `<span class="code-comment">// Lumen Global Illumination Setup</span>

r.Lumen.Enabled = <span class="code-num">1</span>
r.Lumen.TraceMeshSDFs = <span class="code-num">1</span>
r.Lumen.HardwareRayTracing = <span class="code-num">1</span>

<span class="code-comment">// SceneCapture 연동</span>
CaptureSource = SCS_FinalToneCurveHDR
bUseRayTracingIfEnabled = <span class="code-key">true</span>
TargetGamma = <span class="code-num">2.2</span>

<span class="code-comment">// 결과물</span>
SceneCapture → RenderTarget (1920x1080)
           → PostProcess (DOF + Bloom)
           → NDI Output (실시간 방송)`
    },
    rt: {
        label: 'Ray Traced Scene Capture',
        lang: 'C++',
        desc: 'Ray Tracing이 적용된 SceneCapture 컴포넌트. DOF, HDR 톤매핑, 블룸 포함',
        code: `<span class="code-type">URTSceneCaptureComponent</span>::<span class="code-fn">URTSceneCaptureComponent</span>() {
    CaptureSource = <span class="code-type">ESceneCaptureSource</span>::SCS_FinalToneCurveHDR;

    PostProcessSettings.bOverride_DepthOfFieldFstop = <span class="code-key">true</span>;
    PostProcessSettings.bOverride_DepthOfFieldFocalDistance = <span class="code-key">true</span>;
    PostProcessSettings.AutoExposureBias = <span class="code-num">1.0f</span>;
    bUseRayTracingIfEnabled = <span class="code-key">true</span>;
    ShowFlags.MotionBlur = <span class="code-key">true</span>;

    RenderTarget-&gt;<span class="code-fn">InitCustomFormat</span>(
        <span class="code-num">1920</span>, <span class="code-num">1080</span>,
        <span class="code-type">EPixelFormat</span>::PF_B8G8R8A8, <span class="code-key">false</span>);
    RenderTarget-&gt;TargetGamma = <span class="code-num">2.2f</span>;
    RenderTarget-&gt;bNeedsTwoCopies = <span class="code-key">true</span>;
}`
    },
    mobu: {
        label: 'DNABLE — MotionBuilder Retarget',
        lang: 'Workflow',
        desc: 'MotionBuilder에서 VICON 모캡 데이터를 캐릭터 리그에 실시간으로 리타겟하고 LiveLink로 언리얼에 보내는 파이프라인',
        code: `<span class="code-comment">// MotionBuilder Retarget Pipeline</span>

[VICON Optical Markers]
        │
   Labeling → Skeleton Solve
        │
  [Actor (Source)]
        │
  Characterize → T-Pose Mapping
        │
  [Character (Target: VRM)]
        │
  Retarget Setting
   ├─ Reach T/R per bone
   ├─ Pull / Stiffness
   └─ IK Blend (Hands/Feet)
        │
  Plot to Control Rig
        │
  FBX Export → UE5 LiveLink`
    },
    vicon: {
        label: 'DNABLE — Full Body Tracking',
        lang: 'Workflow',
        desc: 'VICON 광학식 모션캡처 + ARKit 페이셜을 결합한 풀바디 트래킹 시스템',
        code: `<span class="code-comment">// VICON + ARKit Hybrid MoCap System</span>

[VICON Vantage Cameras x12]
   ├─ 120fps Optical Tracking
   ├─ Marker Set: 53 points
   └─ Shogun Live → Skeleton Stream
          │
[ARKit TrueDepth Camera]
   ├─ 60fps Facial Tracking
   ├─ 52 Blend Shapes
   └─ LiveLink Face → BS Stream
          │
     ┌────┴────┐
  [Body Data] [Face Data]
     └────┬────┘
    UE5 LiveLink
          │
   [VRM Character]
    Full Body + Face Animation`
    },
    livelink: {
        label: 'LiveLink Camera Control',
        lang: 'C++',
        desc: 'LiveLink 데이터를 CineCamera에 실시간 적용. Mars Mode로 가상 카메라 제어',
        code: `<span class="code-type">void</span> <span class="code-type">ULiveLinkCameraController</span>::<span class="code-fn">SetMarsMode</span>(
    <span class="code-type">bool</span> MarsModeOn,
    <span class="code-type">AA_MarsPoint</span>* InMarsPoint,
    <span class="code-type">TSubclassOf</span>&lt;<span class="code-type">ULiveLinkRole</span>&gt; InRoleClass,
    <span class="code-type">UCineCameraComponent</span>* InCamera) {

    MarsPoint = InMarsPoint;
    MarsPoint-&gt;SaveMars.MarsMode = MarsModeOn;
    MarsMode = MarsModeOn;
    bAutoActivate = MarsModeOn;
    bEvaluateLiveLink = MarsModeOn;

    <span class="code-comment">// LiveLink Role → CineCamera 바인딩</span>
    <span class="code-fn">SetControlledComponent</span>(InRoleClass, InCamera);
}`
    },
    bmd: {
        label: 'BlackMagic Video I/O',
        lang: 'Workflow',
        desc: 'BlackMagic DeckLink을 통한 외부 비디오 입출력. SDI/HDMI 캡처 및 키/필 출력',
        code: `<span class="code-comment">// BlackMagic DeckLink Integration</span>

<span class="code-comment">[Input]</span>
SDI/HDMI Camera → DeckLink Capture
              → MediaTexture (UE5)
              → Virtual Set Background

<span class="code-comment">[Output]</span>
UE5 Render → DeckLink Output
   ├─ Fill: Final Composite (1080p60)
   ├─ Key:  Alpha Matte
   └─ Format: YUV 4:2:2 10bit

<span class="code-comment">[Sync]</span>
Genlock Reference → Frame-accurate sync
DeckLink + NDI 동시 출력 가능`
    },
    claude: {
        label: 'Portfolio — AI-Assisted Dev',
        lang: 'Workflow',
        desc: 'Claude Code를 활용한 AI 페어 프로그래밍. 이 포트폴리오도 Claude Code로 제작',
        code: `<span class="code-comment">// AI-Assisted Development Workflow</span>

[Requirements] → Claude Code CLI
     │
  Architecture Design
  Code Generation
  Real-time Debugging
     │
[This Portfolio]
  ├─ Canvas Particle Renderer
  ├─ SHA-256 Password Lock
  ├─ Google Apps Script Backend
  ├─ Email Notification
  └─ Responsive Design

<span class="code-comment">// 활용 영역</span>
UE5 C++ Boilerplate 생성
Python Tool 자동화 스크립트
Web Frontend/Backend 풀스택`
    },
    mcp: {
        label: 'DNABLE — MCP Toolset',
        lang: 'Workflow',
        desc: '회사 재질 규칙을 아는 AI 툴 6종. 만들고, 검사하고, 값을 다시 읽어 확인한다',
        code: `<span class="code-comment">// 노드 조작이 아니라 규칙 단위의 툴</span>
AI 클라이언트 → MCP 서버(엔진 기본) → 재질 툴셋(직접 제작)

<span class="code-key">읽기</span>  마스터 목록 · 파라미터 조회 · 규칙 검사(단일 / 폴더)
<span class="code-key">쓰기</span>  인스턴스 생성 · 파라미터 일괄 설정

<span class="code-comment">// 검사 7종</span>
에러 3 · 경고 3 · 정보 1

<span class="code-comment">// 엔진 함수가 값을 넣고도 실패로 보고</span>
값 설정 → 다시 읽기 → 같으면 성공`
    },
    aiguard: {
        label: 'DNABLE — AI Guardrails',
        lang: 'Workflow',
        desc: 'AI의 실수를 줄이는 훅과, 그 훅이 정말 동작하는지 보는 테스트',
        code: `<span class="code-comment">// AI 편집 → 훅 검사 → 차단 또는 통과</span>
엔진 수정 표시 없음   → 차단
커밋 형식 다름        → 차단
아티스트의 코드 수정  → 차단 (문서만 허용)

<span class="code-comment">// 훅은 고장 나도 조용히 통과한다</span>
막아야 할 입력   → 막히는지 확인
통과할 입력      → 통과하는지 확인
등록 여부 · 시간 제한 · 문법도 함께 확인`
    },
    comfyui: {
        label: 'DNABLE — AI Image Pipeline',
        lang: 'Workflow',
        desc: 'ComfyUI 노드 기반 AI 이미지 생성 파이프라인. 캐릭터 텍스처/배경 자동 생성',
        code: `<span class="code-comment">// ComfyUI Node Workflow</span>

[Checkpoint: AnimeModel_v3]
        │
  [KSampler]
   ├─ Steps: <span class="code-num">28</span>
   ├─ CFG: <span class="code-num">7.0</span>
   ├─ Sampler: euler_ancestral
   └─ Scheduler: karras
        │
  [ControlNet]
   ├─ OpenPose (캐릭터 포즈)
   ├─ Depth (깊이맵)
   └─ Canny (엣지 가이드)
        │
  [VAE Decode] → [Upscale 2x]
        │
  [Face Restore] → [Final Output]
        │
  UE5 Texture Import (자동화)`
    },
    sd: {
        label: 'DNABLE — Character Texture Gen',
        lang: 'Workflow',
        desc: 'Stable Diffusion + LoRA로 버추얼 아이돌 캐릭터 텍스처 및 의상 생성',
        code: `<span class="code-comment">// Stable Diffusion Texture Pipeline</span>

[Base Model] + [Character LoRA]
        │
  Prompt Engineering
   ├─ Positive: character sheet, T-pose,
   │   cel shading, clean lines
   └─ Negative: blurry, deformed
        │
  img2img (기존 텍스처 기반 변형)
   ├─ Denoising: <span class="code-num">0.45</span>
   └─ ControlNet: Normal Map guide
        │
  [Post-Process]
   ├─ 배경 제거 (rembg)
   ├─ UV 영역 크롭
   └─ PBR 텍스처 분리
        │
  UE5 Material Import`
    },
    n8n: {
        label: 'DNABLE — n8n Pipeline Orchestration',
        lang: 'Workflow',
        desc: 'n8n 웹훅 기반 에셋 생산 자동화 — 요청 폼 접수, 폴더 생성, 컨펌 제출, 검증 게이트, 위반 알림',
        code: `<span class="code-comment">// n8n Asset Pipeline Workflows</span>

<span class="code-comment">[1] 에셋 요청 폼</span>
Custom HTML Form → Webhook 접수
  → 유형 분기 (신규 / 의상 / 배경 / 소품)
  → 작업 DB upsert (제작관리 웹 내부 API 경유)

<span class="code-comment">[2] 작업 시작 → 폴더 생성</span>
Start 버튼 → teamserver API
  → NAS SOP 폴더 트리 생성 (category/variation)
  → 자가복구 배포 (수동 chmod 불요)

<span class="code-comment">[3] 컨펌 제출 + 검증 게이트</span>
Confirm Form (이미지 업로드)
  → 검증: 누락 · SOP 위반 검사
  → 위반 시 제출 차단 / 통과 시 관리자 알림

<span class="code-comment">[4] 위반 알림</span>
SVN post-commit → 경로 룰 검사
  → 파트별 구글챗 방 라우팅
  → 신규 / 재발 / 해결 · 방치 에스컬레이션

<span class="code-comment">[5] 작업목록 ↔ 팀 보드 양방향 sync + 즉시 배정</span>
요청 접수 → 즉시 씨딩+배정 알림 (&lt;1분, 크론 대기 제거)
작업목록 → 팀 보드 자동 등록 · 상태 push
팀 보드  → 작업일자 pull 회수 (양방향)
이중 구현(n8n ↔ Python)은 한쪽만 고치면 훅이 알려 주게 했고, 이후 Python 한 벌로 합쳤다
전 연산 멱등 — 재실행 · 중복 등록 안전`
    },
    reconcile: {
        label: 'DNABLE — Engine Reconcile (svnlook)',
        lang: 'Python / PHP',
        desc: 'svnlook으로 워킹카피 없이 저장소 트리를 읽어 카탈로그의 엔진 반영 상태를 자동 대조',
        code: `<span class="code-comment"># teamserver (PHP) — svn_content 액션</span>
<span class="code-key">svnlook</span> tree &lt;repo&gt;/Content/&lt;Category&gt;
  → { category: { asset: [variations] } }   <span class="code-comment"># 인증·WC 불요</span>

<span class="code-comment"># notion_catalog.run_reconcile (Python)</span>
<span class="code-key">for</span> asset <span class="code-key">in</span> catalog:
    reflected = asset.code <span class="code-key">in</span> svn_tree
    <span class="code-fn">set_column</span>(asset, <span class="code-str">"엔진 반영"</span>, reflected)

<span class="code-comment"># 안전장치: 조회 실패 시 컬럼 미변경 (전량 미반영 오탐 방지)</span>
<span class="code-key">if</span> svn_tree <span class="code-key">is</span> <span class="code-key">None</span>:
    <span class="code-fn">skip</span>()   <span class="code-comment"># 판별 보류</span>`
    },
    react: {
        label: 'SoulxHomePage — Company Website',
        lang: 'TypeScript',
        desc: 'React + TypeScript 기반 회사 웹사이트. 반응형 디자인 + 다국어 지원',
        code: `<span class="code-key">const</span> <span class="code-fn">SoulxHomePage</span>: <span class="code-type">FC</span> = () =&gt; {
    <span class="code-key">const</span> [locale, setLocale] = <span class="code-fn">useState</span>&lt;<span class="code-str">'ko'</span>|<span class="code-str">'en'</span>|<span class="code-str">'ja'</span>&gt;(<span class="code-str">'ko'</span>);
    <span class="code-key">const</span> sections = <span class="code-fn">useMemo</span>(() =&gt; [
        { id: <span class="code-str">'hero'</span>,     component: &lt;<span class="code-type">Hero</span> /&gt; },
        { id: <span class="code-str">'product'</span>,  component: &lt;<span class="code-type">ProductShowcase</span> /&gt; },
        { id: <span class="code-str">'tech'</span>,     component: &lt;<span class="code-type">TechStack</span> /&gt; },
        { id: <span class="code-str">'team'</span>,     component: &lt;<span class="code-type">TeamMembers</span> /&gt; },
        { id: <span class="code-str">'contact'</span>,  component: &lt;<span class="code-type">ContactForm</span> /&gt; },
    ], [locale]);

    <span class="code-key">return</span> (
        &lt;<span class="code-type">LocaleContext.Provider</span> value={locale}&gt;
            {sections.<span class="code-fn">map</span>(s =&gt;
                &lt;<span class="code-type">LazySection</span> key={s.id} id={s.id}&gt;
                    {s.component}
                &lt;/<span class="code-type">LazySection</span>&gt;)}
        &lt;/<span class="code-type">LocaleContext.Provider</span>&gt;
    );
};`
    },
    redux: {
        label: 'App Launcher — State Management',
        lang: 'TypeScript',
        desc: 'Redux 기반 앱 상태 관리. 다운로드 진행률, 설치 상태, 사용자 설정 관리',
        code: `<span class="code-key">interface</span> <span class="code-type">AppState</span> {
    type: <span class="code-type">SyncStatus</span>;  <span class="code-comment">// downloading | installing | done</span>
    isInstalled: <span class="code-type">boolean</span>;
    installPath: <span class="code-type">string</span>;
    progress: { downloaded: <span class="code-type">number</span>; total: <span class="code-type">number</span> };
    programSize: { downloadSize: <span class="code-type">string</span>; installSize: <span class="code-type">string</span> };
}

<span class="code-key">const</span> appReducer = (<span class="code-key">state</span>, action) =&gt; {
    <span class="code-key">switch</span> (action.type) {
        <span class="code-key">case</span> <span class="code-str">'SET_CONFIGS'</span>:
            <span class="code-key">return</span> { ...state, ...action.payload };
        <span class="code-key">case</span> <span class="code-str">'UPDATE_PROGRESS'</span>:
            <span class="code-key">return</span> { ...state, progress: action.payload };
        <span class="code-key">case</span> <span class="code-str">'INSTALL_COMPLETE'</span>:
            <span class="code-key">return</span> { ...state, type: SyncStatus.done,
                     isInstalled: <span class="code-key">true</span> };
    }
};`
    },
    threejs: {
        label: 'BabylonJS — 3D Web Viewer',
        lang: 'TypeScript',
        desc: 'BabylonJS 기반 3D 웹 뷰어. Matterport SDK 연동으로 공간 시각화',
        code: `<span class="code-key">const</span> <span class="code-fn">initScene</span> = <span class="code-key">async</span> (canvas: <span class="code-type">HTMLCanvasElement</span>) =&gt; {
    <span class="code-key">const</span> engine = <span class="code-key">new</span> <span class="code-type">Engine</span>(canvas, <span class="code-key">true</span>);
    <span class="code-key">const</span> scene = <span class="code-key">new</span> <span class="code-type">Scene</span>(engine);

    <span class="code-comment">// PBR Environment</span>
    scene.environmentTexture = <span class="code-type">CubeTexture</span>
        .<span class="code-fn">CreateFromPrefilteredData</span>(envUrl, scene);

    <span class="code-comment">// Matterport SDK 공간 데이터 로드</span>
    <span class="code-key">const</span> sdk = <span class="code-key">await</span> <span class="code-fn">connectSdk</span>(iframeEl);
    <span class="code-key">const</span> modelData = <span class="code-key">await</span> sdk.Model.<span class="code-fn">getData</span>();

    <span class="code-comment">// 3D 공간 메쉬 생성</span>
    modelData.sweeps.<span class="code-fn">forEach</span>(sweep =&gt; {
        <span class="code-key">const</span> marker = <span class="code-type">MeshBuilder</span>.<span class="code-fn">CreateSphere</span>(
            sweep.id, { diameter: <span class="code-num">0.3</span> }, scene);
        marker.position = <span class="code-key">new</span> <span class="code-type">Vector3</span>(...sweep.position);
    });

    engine.<span class="code-fn">runRenderLoop</span>(() =&gt; scene.<span class="code-fn">render</span>());
};`
    },
    aws: {
        label: 'Cloud Infrastructure',
        lang: 'Workflow',
        desc: 'AWS 기반 서비스 인프라. EC2 + S3 + CloudFront 구성',
        code: `<span class="code-comment">// AWS Infrastructure</span>

[CloudFront CDN]
      │
  [S3 Bucket]
   ├─ App Installer (.zip)
   ├─ Patch Files (delta)
   └─ Static Assets

[EC2 Instance]
   ├─ Download Server (:4000)
   ├─ Version API
   └─ License Validation

<span class="code-comment">// Deployment Pipeline</span>
UE5 Package Build
  → ZIP Compress
  → S3 Upload (aws cli)
  → CloudFront Invalidation
  → Launcher Auto-Update Trigger`
    },
    git: {
        label: 'DNABLE — Git Branch Strategy',
        lang: 'Workflow',
        desc: 'UE5 대규모 프로젝트 Git 브랜치 전략. 소스는 Git, 대용량 에셋은 SVN으로 분리 + 브랜치 정책',
        code: `<span class="code-comment">// Git Branch Strategy (UE5 Project)</span>

main ──────────────────────────────→
  │
  ├─ develop ──────────────────────→
  │    ├─ feature/toon-shader
  │    ├─ feature/ndi-output
  │    ├─ feature/arkit-mocap
  │    └─ fix/arm-collision
  │
  └─ release/1.0 ─────────────────→

<span class="code-comment">// Git LFS Tracking</span>
*.uasset, *.umap, *.fbx, *.png
*.wav, *.mp4, *.exr

<span class="code-comment">// Commit Convention</span>
[Feature] Add toon shading model
[Fix] Resolve arm IK collision
[Shader] Update SDF face shadow`
    },
    svn: {
        label: 'DNABLE — Perforce/SVN Asset Pipeline',
        lang: 'Workflow',
        desc: 'UE5 바이너리 에셋은 SVN, 소스 코드는 Git으로 나눠 관리하는 병행 운용',
        code: `<span class="code-comment">// Asset Version Control Strategy</span>

[Git] ← Source Code (.cpp, .h, .cs)
       ← Configs (.ini, .json)
       ← Shaders (.usf, .ush)

[SVN/Perforce] ← Binary Assets
   ├─ Content/Characters/   (*.uasset)
   ├─ Content/Maps/         (*.umap)
   ├─ Content/Textures/     (*.png, *.exr)
   ├─ Content/Animations/   (*.fbx)
   └─ Content/Audio/        (*.wav)

<span class="code-comment">// Lock 정책</span>
*.umap → Exclusive Lock (맵 충돌 방지)
*.uasset → Advisory Lock`
    },
    steam: {
        label: 'Steam Distribution',
        lang: 'Workflow',
        desc: 'Steam 빌드 및 배포 파이프라인. Steamworks SDK 연동',
        code: `<span class="code-comment">// Steam Build & Deploy Pipeline</span>

[UE5 Package]
  → Shipping Build (Win64)
  → Steam Content Builder
      │
  app_build.vdf
   ├─ AppID: <span class="code-num">XXXXXX</span>
   ├─ Depot: content\\*
   └─ Branch: default / beta

<span class="code-comment">// Steamworks Integration</span>
SteamAPI_Init()
  ├─ Achievement Unlock
  ├─ Cloud Save (UserData)
  ├─ Workshop (UGC)
  └─ Rich Presence

<span class="code-comment">// Deploy</span>
steamcmd +login +run_app_build
  → SteamPipe Upload
  → Set Live Branch
  → Release Note 작성`
    },
    hlsl: {
        label: 'DNABLE — Custom Toon Shader',
        lang: 'HLSL',
        desc: '초기 프로토타입 — Anisotropy 값으로 NPR(셀 셰이딩)과 PBR(물리 기반 렌더링)을 블렌딩하던 커스텀 BxDF. 지금은 엔진 안의 전용 툰 셰이딩으로 대체했다',
        code: `<span class="code-type">FDirectLighting</span> <span class="code-fn">SelShaderBxDF</span>(<span class="code-type">FGBufferData</span> GBuffer, <span class="code-type">half3</span> N, V, L,
                              <span class="code-type">float</span> Falloff, <span class="code-type">half</span> NoL) {
    <span class="code-type">BxDFContext</span> Context;
    Init(Context, N, V, L);
    Context.NoV = <span class="code-fn">saturate</span>(<span class="code-fn">abs</span>(Context.NoV) + <span class="code-num">1e-5</span>);

    <span class="code-comment">// NPR: Raw NoL for cel shading</span>
    Lighting.Diffuse = Falloff * NoL;

    <span class="code-comment">// PBR: DiffuseColor/PI + GGX Specular</span>
    <span class="code-type">float3</span> PBRDiffuse = FalloffColor * GBuffer.DiffuseColor * TOON_INV_PI;
    <span class="code-type">float3</span> PBRSpecular = FalloffColor * <span class="code-fn">CalculatePBRSpecular</span>(
        GBuffer.Roughness, GBuffer.Metallic, GBuffer.BaseColor, N, V, L);

    <span class="code-comment">// Anisotropy 기반 NPR ↔ PBR 블렌드</span>
    <span class="code-type">half</span> Blend = <span class="code-fn">saturate</span>(GBuffer.Anisotropy);
    <span class="code-key">return</span> <span class="code-fn">lerp</span>(NPRResult, PBRResult, Blend);
}`
    },
    cpp: {
        label: 'DNABLE — DeckLink Multi-Channel Output',
        lang: 'C++',
        desc: '초기 구성 — 언리얼 미디어 출력 기능으로 DeckLink 4채널 SDI 동시 출력. 채널별 독립 RenderTarget. 지금은 4K 송출 화면 하나에 집중하는 구성으로 바꿨다',
        code: `<span class="code-type">void</span> <span class="code-type">UBroadcastOutputManager</span>::<span class="code-fn">InitializeChannels</span>(
    <span class="code-type">int32</span> NumChannels) {
    <span class="code-key">for</span> (<span class="code-type">int32</span> i = <span class="code-num">0</span>; i &lt; NumChannels; ++i) {
        <span class="code-type">FOutputChannel</span>&amp; Ch = OutputChannels.<span class="code-fn">AddDefaulted_GetRef</span>();
        Ch.DeviceIndex = i;

        <span class="code-comment">// 채널별 독립 RenderTarget 생성</span>
        Ch.RenderTarget = <span class="code-fn">NewObject</span>&lt;<span class="code-type">UTextureRenderTarget2D</span>&gt;();
        Ch.RenderTarget-&gt;<span class="code-fn">InitCustomFormat</span>(
            Resolutions[i].X, Resolutions[i].Y,
            <span class="code-type">EPixelFormat</span>::PF_B8G8R8A8, <span class="code-key">false</span>);

        <span class="code-comment">// Genlock Reference 프레임 동기화</span>
        <span class="code-key">if</span> (bUseGenlock &amp;&amp; GenlockSource) {
            Ch.SyncMode = <span class="code-type">EDeckLinkSync</span>::Genlock;
            Ch.ReferenceSource = GenlockSource;
        }

        <span class="code-comment">// DeckLink SDK Output 초기화</span>
        Ch.DeckLinkOutput = <span class="code-fn">CreateDeckLinkOutput</span>(i);
        Ch.DeckLinkOutput-&gt;<span class="code-fn">EnableVideoOutput</span>(
            bmdModeHD1080p60, bmdVideoOutputFlagDefault);
    }
}`
    },
    shading: {
        label: 'GPU Color Conversion',
        lang: 'HLSL',
        desc: 'NDI 방송 송출을 위한 BGRA → UYVY 실시간 GPU 색공간 변환 (4:2:2 크로마 서브샘플링)',
        code: `<span class="code-type">void</span> <span class="code-fn">NDIIOBGRAtoUYVYPS</span>(<span class="code-type">float4</span> InPosition : SV_POSITION,
                       <span class="code-type">float2</span> InUV : TEXCOORD0,
                       <span class="code-key">out</span> <span class="code-type">float4</span> OutColor : SV_Target0) {
    <span class="code-type">float3x3</span> RGBToYCbCrMat = {
        <span class="code-num">0.183</span>,  <span class="code-num">0.614</span>,  <span class="code-num">0.062</span>,
       <span class="code-num">-0.101</span>, <span class="code-num">-0.339</span>,  <span class="code-num">0.439</span>,
        <span class="code-num">0.439</span>, <span class="code-num">-0.399</span>, <span class="code-num">-0.040</span>  };

    <span class="code-comment">// 인접 2픽셀 샘플링 → YCbCr 변환</span>
    <span class="code-type">float3</span> YUV0 = <span class="code-fn">mul</span>(RGBToYCbCrMat, RGB0) + RGBToYCbCrVec;
    <span class="code-type">float3</span> YUV1 = <span class="code-fn">mul</span>(RGBToYCbCrMat, RGB1) + RGBToYCbCrVec;

    OutColor.xz = (YUV0.zy + YUV1.zy) / <span class="code-num">2.0</span>;  <span class="code-comment">// Cb, Cr 평균</span>
    OutColor.y  = YUV0.x;   <span class="code-comment">// Y0</span>
    OutColor.w  = YUV1.x;   <span class="code-comment">// Y1</span>
}`
    },
    arkit: {
        label: 'DNABLE — ARKit Facial MoCap',
        lang: 'C++',
        desc: '52개 ARKit Blend Shape 실시간 리매핑. 스레드 안전 스냅샷 패턴으로 데이터 경합 방지',
        code: `<span class="code-type">void</span> <span class="code-type">UARKitFacialPreProcessor</span>::<span class="code-fn">UpdateWorkerSnapshot</span>() {
    <span class="code-comment">// Atomic swap — 이전 워커는 기존 데이터로 계속 동작</span>
    <span class="code-type">TSharedPtr</span>&lt;<span class="code-type">FWorker</span>, <span class="code-type">ESPMode</span>::ThreadSafe&gt; NewWorker =
        <span class="code-fn">MakeShared</span>&lt;<span class="code-type">FWorker</span>, <span class="code-type">ESPMode</span>::ThreadSafe&gt;();

    <span class="code-key">for</span> (<span class="code-key">const</span> <span class="code-type">FName</span>&amp; Name : <span class="code-fn">GetARKitBlendShapeNames</span>()) {
        <span class="code-key">const</span> <span class="code-type">FRemap</span>* Data = RemapSettings-&gt;<span class="code-fn">GetBlendShapeRemap</span>(Name);
        <span class="code-key">if</span> (Data) NewWorker-&gt;Snapshot.<span class="code-fn">Add</span>(Name, *Data);
    }
    WorkerInstance = NewWorker;  <span class="code-comment">// 원자적 교체</span>
}

<span class="code-comment">// 커브 기반 리매핑 파이프라인</span>
Value *= RemapData-&gt;Multiplier;
Value += RemapData-&gt;Offset;
Value = <span class="code-fn">FMath::Clamp</span>(Value, MinLimit, MaxLimit);
<span class="code-key">if</span> (RemapData-&gt;bUseCurveRemap)
    Value = RemapData-&gt;RemapCurve.<span class="code-fn">Eval</span>(Value);`
    },
    ndi: {
        label: 'DNABLE — NDI Double-Buffer',
        lang: 'C++',
        desc: '초기에 쓰던 NDI 공식 플러그인의 GPU→CPU 비동기 텍스처 리드백 이중 버퍼 구조. 지금은 언리얼 내장 NDI 출력으로 바꿨다',
        code: `<span class="code-key">class</span> <span class="code-type">MappedTextureASyncSender</span> {
    <span class="code-type">MappedTexture</span> MappedTextures[<span class="code-num">2</span>];  <span class="code-comment">// 이중 버퍼</span>
    <span class="code-type">int32</span> CurrentIndex = <span class="code-num">0</span>;
<span class="code-key">public</span>:
    <span class="code-type">void</span> <span class="code-fn">Resolve</span>(<span class="code-type">FRHICommandListImmediate</span>&amp; RHICmdList,
                 <span class="code-type">FRHITexture</span>* Source, <span class="code-key">const</span> <span class="code-type">FResolveRect</span>&amp; Rect);
    <span class="code-type">void</span> <span class="code-fn">Map</span>(<span class="code-type">FRHICommandListImmediate</span>&amp; RHICmdList,
             <span class="code-type">int32</span>&amp; W, <span class="code-type">int32</span>&amp; H, <span class="code-type">int32</span>&amp; Stride);
    <span class="code-type">void</span> <span class="code-fn">Send</span>(<span class="code-type">FRHICommandListImmediate</span>&amp; RHICmdList,
              <span class="code-type">NDIlib_send_instance_t</span> p_send,
              <span class="code-type">NDIlib_video_frame_v2_t</span>&amp; frame);
};

<span class="code-comment">// Letterbox / Pillarbox 비율 보정</span>
<span class="code-type">float</span> FrameRatio  = FrameSize.X / (<span class="code-type">float</span>)FrameSize.Y;
<span class="code-type">float</span> TargetRatio = TargetSize.X / (<span class="code-type">float</span>)TargetSize.Y;
<span class="code-key">if</span> (TargetRatio &gt; FrameRatio)
    NewSize.Y = <span class="code-fn">FMath::RoundToInt</span>(FrameSize.X / TargetRatio);`
    },
    audio: {
        label: 'NDI Audio Channel Mixing',
        lang: 'C++',
        desc: 'NDI 수신 오디오 채널 자동 다운믹스/업믹스. Float32 → Int16 변환 포함',
        code: `<span class="code-type">int32</span> <span class="code-fn">GeneratePCMData</span>(<span class="code-type">uint8</span>* PCMData, <span class="code-type">int32</span> SamplesNeeded) {
    <span class="code-fn">NDIlib_framesync_capture_audio</span>(p_framesync, &amp;audio_frame,
        requested_rate, <span class="code-num">0</span>, <span class="code-fn">FMath::Min</span>(available, requested));

    <span class="code-key">if</span> (req_ch &lt; audio_frame.no_channels) {
        <span class="code-comment">// 다운믹스: 초과 채널 → 기존 채널에 합산</span>
        <span class="code-key">for</span> (<span class="code-type">int32</span> src = req_ch; src &lt; no_ch; ++src)
            <span class="code-key">for</span> (<span class="code-type">int32</span> dst = <span class="code-num">0</span>; dst &lt; req_ch; ++dst)
                <span class="code-key">for</span> (<span class="code-type">int32</span> i = <span class="code-num">0</span>; i &lt; no_samples; ++i)
                    dst_data[i] += src_data[i];
    } <span class="code-key">else if</span> (req_ch &gt; audio_frame.no_channels) {
        <span class="code-comment">// 업믹스: 소스 채널 평균으로 빈 채널 채우기</span>
        sample_value /= audio_frame.no_channels;
        <span class="code-type">int16</span> sample = <span class="code-fn">FMath::Clamp</span>(
            <span class="code-fn">FMath::RoundToInt</span>(value * <span class="code-num">32767.0f</span>), INT16_MIN, INT16_MAX);
    }
}`
    },
    electron: {
        label: 'Electron App Launcher',
        lang: 'TypeScript',
        desc: 'IPC 기반 다운로드 → ZIP 압축해제 → 설치 파이프라인. 진행률 실시간 전송',
        code: `<span class="code-fn">ipcMain</span>.<span class="code-fn">handle</span>(<span class="code-str">'install-app'</span>, (event, configs) =&gt; {
    <span class="code-type">http</span>.<span class="code-fn">get</span>(<span class="code-str">'http://127.0.0.1:4000/download'</span>, res =&gt; {
        <span class="code-key">const</span> fileName = res.headers[<span class="code-str">'filename'</span>].<span class="code-fn">toString</span>();
        <span class="code-key">const</span> file = <span class="code-type">fs</span>.<span class="code-fn">createWriteStream</span>(fileName);
        configs.progress.total = <span class="code-fn">parseInt</span>(res.headers[<span class="code-str">'content-length'</span>]);
        res.<span class="code-fn">pipe</span>(file);

        <span class="code-comment">// 다운로드 진행률 → Renderer IPC 전송</span>
        res.<span class="code-fn">on</span>(<span class="code-str">'data'</span>, chunk =&gt; {
            configs.progress.downloaded += chunk.length;
            event.sender.<span class="code-fn">send</span>(<span class="code-str">'set-app-configs'</span>, configs);
        });

        file.<span class="code-fn">on</span>(<span class="code-str">'finish'</span>, () =&gt; {
            file.<span class="code-fn">close</span>();
            <span class="code-comment">// ZIP 압축해제 → 설치</span>
            <span class="code-key">let</span> zip = <span class="code-key">new</span> <span class="code-type">AdmZip</span>(fileName);
            zip.<span class="code-fn">extractAllToAsync</span>(installPath, <span class="code-key">true</span>);
            configs.isInstalled = <span class="code-key">true</span>;
            <span class="code-type">fs</span>.<span class="code-fn">unlink</span>(fileName, err =&gt; {});
        });
    });
});`
    },
    python: {
        label: 'DNABLE — Face Shadow SDF Generator',
        lang: 'Python',
        desc: 'Euclidean Distance Transform 기반 SDF 생성. 바이너리 마스크 → 부호 거리장 → 텍스처 변환',
        code: `<span class="code-key">from</span> scipy <span class="code-key">import</span> ndimage
<span class="code-key">import</span> numpy <span class="code-key">as</span> np

<span class="code-key">def</span> <span class="code-fn">generate_sdf</span>(binary, max_dist):
    <span class="code-comment"># Euclidean Distance Transform</span>
    dist_outside = ndimage.<span class="code-fn">distance_transform_edt</span>(~binary)
    dist_inside  = ndimage.<span class="code-fn">distance_transform_edt</span>(binary)

    <span class="code-comment"># SDF: positive outside, negative inside</span>
    sdf = dist_outside - dist_inside

    <span class="code-comment"># Normalize to 0-255 grayscale texture</span>
    sdf_norm = (sdf / max_dist) * <span class="code-num">127.5</span> + <span class="code-num">127.5</span>
    sdf_norm = np.<span class="code-fn">clip</span>(sdf_norm, <span class="code-num">0</span>, <span class="code-num">255</span>).<span class="code-fn">astype</span>(np.uint8)

    <span class="code-key">return</span> Image.<span class="code-fn">fromarray</span>(sdf_norm)`
    },
    notion: {
        label: 'Notion API Automation',
        lang: 'Python',
        desc: 'Notion API를 통한 일일/주간 자동 보고 시스템. Markdown → Notion 블록 변환 포함',
        code: `<span class="code-comment"># Notion Daily Report Automation</span>
<span class="code-key">POST</span> /v1/pages → Create daily report page
<span class="code-key">PATCH</span> /v1/blocks/{id}/children → Append blocks

<span class="code-comment"># Markdown → Notion Block Converter</span>
## Heading   → heading_2 block
- List item  → bulleted_list_item
**bold**     → rich_text annotations
\`code\`      → inline code annotation

<span class="code-comment"># Workflow</span>
/done command
  → Collect today's commits (3 repos)
  → Convert to Markdown summary
  → POST to Notion daily page
  → Duplicate detection by date + category
  → Batch block ops (delete + create, 100/req)

<span class="code-comment"># Weekly Report</span>
Aggregate daily pages → weekly_report page
  → Category tags: [렌더링] [방송] [파이프라인]
  → Auto-link to daily detail pages`
    },
    pipeline: {
        label: 'StudioSetup — Studio Pipeline',
        lang: 'Python / YAML',
        desc: 'UE5 커스텀 엔진 빌드 → 프리컴파일 배포까지 자동화하는 스튜디오 파이프라인 설계',
        code: `<span class="code-comment"># config.toml — 통합 설정</span>
<span class="code-key">[git]</span>
vanilla_repo = <span class="code-str">"DnableCorp/VanillaUnrealEngine"</span>  <span class="code-comment"># branch: 5.5</span>
engine_repo  = <span class="code-str">"DnableCorp/CustomEngine"</span>       <span class="code-comment"># branch: studio-main</span>
project_repo = <span class="code-str">"DnableCorp/StudioProject"</span>       <span class="code-comment"># branch: main</span>

<span class="code-key">[pipeline]</span>
<span class="code-comment"># Role-based Setup Automation</span>
setup-developer  = [00, 01, 02, 03, 04, 05, 06, 09]
setup-character  = [00A, 10, 05, 06s]  <span class="code-comment"># no maps</span>
setup-level      = [00A, 10, 05, 06s, 08]
setup-viewer     = [00A, 10, 05, 06s]

<span class="code-comment"># Step 04: Build Engine</span>
<span class="code-comment"># Step 09: Push to GitHub</span>
<span class="code-comment"># Step 10: Sync Prebuilt from SVN NAS</span>

<span class="code-comment"># release.yml — Tag-triggered Release (초기 구성, 이후 테스트 · 버전 · 릴리스를 한 워크플로로 통합)</span>
<span class="code-key">on:</span> push: tags: [<span class="code-str">'v*'</span>]
  → Create ZIP → GitHub Release → NAS deploy`
    },
    gitflow: {
        label: 'Studio Gitflow Strategy',
        lang: 'Git',
        desc: '3개 레포에 걸친 Gitflow 브랜치 전략 및 엔진 업스트림 병합 워크플로우. 예시는 5.5 때의 초기 구성이며, 5.8부터는 원본 이력을 임시로 이어 붙여 3-way로 병합한다',
        code: `<span class="code-comment">// Engine Branch Model</span>
studio-main ← 안정 빌드 (프리컴파일 배포 대상)
    ↑ merge
  dev ← 통합 개발 브랜치
    ↑ merge
  feature/hun, feature/sub ← 개발자별 피처 브랜치

<span class="code-comment">// Upstream Merge Workflow</span>
VanillaUnrealEngine (5.5) → vanilla-sync
    → vanilla-merge → CustomEngine (studio-main)
    → 충돌 해결: // Custom Engine Start 마커 기준

<span class="code-comment">// Commit Convention (Korean Tags)</span>
[기능]  새 기능 추가
[수정]  버그 수정
[문서]  문서 업데이트
[리팩터] 구조 개선
[렌더링] 셰이더/파이프라인 변경

<span class="code-comment">// Engine Source Modification Marker</span>
<span class="code-key">// ----Custom Engine Start 2026-03-10----</span>
  modified code here...
<span class="code-key">// ----Custom Engine End----</span>`
    },
    ghactions: {
        label: 'GitHub Actions CI/CD',
        lang: 'YAML',
        desc: '초기 구성 — Tag 기반 릴리스 자동화. 지금은 테스트 통과, 버전 올리기, 릴리스 발행을 한 워크플로로 묶었다',
        code: `<span class="code-comment"># StudioSetup release.yml</span>
<span class="code-key">name:</span> Release
<span class="code-key">on:</span>
  push:
    tags: [<span class="code-str">'v*'</span>]

<span class="code-key">jobs:</span>
  release:
    runs-on: ubuntu-latest
    steps:
      - <span class="code-key">uses:</span> actions/checkout@v4
      - <span class="code-key">run:</span> |
          VERSION=\${GITHUB_REF#refs/tags/v}
          <span class="code-comment"># Bundle pipeline package</span>
          mkdir -p release &amp;&amp; cp -r src/ release/
          cp pyproject.toml config.toml release/
          zip -r StudioSetup-v\$VERSION.zip release/
      - <span class="code-key">uses:</span> softprops/action-gh-release@v2
        with:
          files: StudioSetup-*.zip
          generate_release_notes: <span class="code-num">true</span>`
    },
    docker: {
        label: 'Docker & Container Deployment',
        lang: 'Docker / Shell',
        desc: 'NAS TeamServer Docker 배포 및 AWS ECR/ECS 컨테이너 배포 경험',
        code: `<span class="code-comment"># TeamServer — NAS Docker Deployment</span>
<span class="code-key">FROM</span> php:8.2-apache
<span class="code-key">COPY</span> api.php /var/www/html/
<span class="code-key">RUN</span> a2enmod rewrite
<span class="code-key">EXPOSE</span> 80

<span class="code-comment"># docker-compose.yml</span>
<span class="code-key">services:</span>
  teamserver:
    build: .
    ports: [<span class="code-str">"8080:80"</span>]
    volumes:
      - ./passwd:/etc/svn/passwd
    logging:
      options:
        max-size: <span class="code-str">"10m"</span>
        max-file: <span class="code-str">"3"</span>

<span class="code-comment"># Deploy to Synology NAS</span>
deploy-to-nas.ps1 → docker build → docker push
  → ssh nas "docker-compose up -d"`
    },
    fastapi: {
        label: 'StudioSetup Dashboard',
        lang: 'Python',
        desc: 'FastAPI 기반 팀 대시보드 — 파이프라인 실행, 인증, 상태 관리',
        code: `<span class="code-comment"># studio-pipeline/dashboard/main.py</span>
<span class="code-key">from</span> fastapi <span class="code-key">import</span> FastAPI, Depends
<span class="code-key">from</span> studio_pipeline.core <span class="code-key">import</span> git_ops, svn_ops

app = FastAPI(title=<span class="code-str">"Studio Dashboard"</span>)

<span class="code-key">@app.post</span>(<span class="code-str">"/api/auth/login"</span>)
<span class="code-key">async def</span> <span class="code-fn">login</span>(creds: LoginRequest):
    <span class="code-comment"># SVN passwd 검증 via TeamServer API</span>
    verified = <span class="code-key">await</span> teamserver.<span class="code-fn">verify</span>(creds)
    <span class="code-key">return</span> {<span class="code-str">"token"</span>: create_session(verified)}

<span class="code-key">@app.post</span>(<span class="code-str">"/api/pipeline/{step}"</span>)
<span class="code-key">async def</span> <span class="code-fn">run_step</span>(step: str, user=Depends(auth)):
    <span class="code-comment"># Execute pipeline step (00~10)</span>
    result = <span class="code-key">await</span> pipeline.<span class="code-fn">execute</span>(step, user)
    <span class="code-key">return</span> {<span class="code-str">"status"</span>: <span class="code-str">"ok"</span>, <span class="code-str">"log"</span>: result}`
    },
    port57: {
        label: 'DNABLE — UE 5.7 Engine Port Automation',
        lang: 'Bash / Python',
        desc: '762개 엔진 수정 마커를 459개 패치로 추출 후 클린 5.7 베이스라인에 3-way 머지로 자동 재적용. 직접 구축한 Claude Code 하네스 + AI로 포팅+디버깅 약 1주 완료',
        code: `<span class="code-comment"># extract_patches.sh — 마커 블록 → 패치 추출</span>
<span class="code-key">while</span> IFS= read -r file; do
  <span class="code-comment"># // Custom Engine Start YYYY-MM-DD ~ End 블록 파싱</span>
  <span class="code-fn">awk</span> '/Custom Engine Start/{f=1} f{print} /Custom Engine End/{f=0}' \\
    "$file" &gt; "patches/\${file//\\//_}.patch"
<span class="code-key">done</span> &lt; modified_files.txt   <span class="code-comment"># 158 files → 762 blocks</span>

<span class="code-comment"># apply.py — 3-way 머지 재적용</span>
<span class="code-key">for</span> patch <span class="code-key">in</span> load_patches():   <span class="code-comment"># 387 marked + 72 orphan</span>
    result = <span class="code-fn">three_way_merge</span>(base_57, patch.hunk, patch.context)
    <span class="code-key">if</span> result.clean:
        applied += <span class="code-num">1</span>       <span class="code-comment"># 98.5% 자동</span>
    <span class="code-key">else</span>:
        conflict_queue.<span class="code-fn">append</span>(patch)   <span class="code-comment"># 50 파일 수작업</span>

<span class="code-comment"># 결과: 762 마커 → 459 패치 → 98.5% 자동 재적용</span>
<span class="code-comment">#       3 파일만 재구현 (IR 시스템 마이그레이션 등)</span>
<span class="code-comment"># AI 시스템 + 자체 하네스 합작 — 포팅+디버깅+빌드 안정화 약 1주</span>`
    },
    harness: {
        label: 'StudioSetup — Claude Code Production Harness',
        lang: 'Shell / Markdown',
        desc: '파일 경로 기반 규칙 라우터 + 엔진 수정 마커 검증 훅. 3개 저장소에 컨텍스트별 규칙 자동 적용',
        code: `<span class="code-comment"># Context Router — 파일 경로 → 규칙 자동 분기</span>
CustomEngine/*   → C++ Epic 표준 + 수정 마커 필수
StudioProject/*  → UE5 프로젝트 규칙 (변수명 축약 금지)
src/pipeline/*   → Python 파이프라인 규칙

<span class="code-comment"># check-engine-marker.sh (PreToolUse 훅)</span>
<span class="code-key">if</span> [[ "$FILE" == CustomEngine/Engine/Source/* ]]; <span class="code-key">then</span>
  <span class="code-key">if</span> ! <span class="code-fn">grep</span> -q "Custom Engine Start $(date +%Y)" "$FILE"; <span class="code-key">then</span>
    <span class="code-fn">echo</span> "차단: 엔진 수정에는 날짜 마커가 필요합니다" &gt;&amp;2
    <span class="code-key">exit</span> <span class="code-num">2</span>   <span class="code-comment"># 저장 자체를 막음</span>
  <span class="code-key">fi</span>
<span class="code-key">fi</span>

<span class="code-comment"># Custom Sub-Agents (3종)</span>
engine-reviewer  → 마커 날짜/Epic 표준 감사
shader-debugger  → 톤 셰이더 채널 격리 진단
svn-resolver     → Git 오버레이 충돌 분석 (비수정)

<span class="code-comment"># Feedback Loop — 신뢰도 축적 → 자동 승격</span>
사용자 교정/확인 → confidence +1 → 5/5 → 규칙 승격`
    },
    streamdeck: {
        label: 'DNABLE — Stream Deck Broadcast Plugin',
        lang: 'TypeScript',
        desc: 'Stream Deck 물리 버튼으로 UE 방송 제어. OSC 전송 + Property Inspector + 캐릭터별 팔로우캠 색상',
        code: `<span class="code-key">class</span> <span class="code-type">CameraSwitchAction</span> <span class="code-key">extends</span> <span class="code-type">SingletonAction</span> {
    <span class="code-fn">onKeyDown</span>(ev: <span class="code-type">KeyDownEvent</span>&lt;<span class="code-type">Settings</span>&gt;) {
        <span class="code-key">const</span> { channel, character } = ev.payload.settings;

        <span class="code-comment">// 초기 구성: 채널에 바로 전송 (지금은 프리뷰에만 걸고 CUT 키로 송출)</span>
        <span class="code-key">this</span>.osc.<span class="code-fn">send</span>(<span class="code-str">\`/studio/channel/\${channel}/source\`</span>, character);

        <span class="code-comment">// 팔로우캠: 타겟 캐릭터별 버튼 색상</span>
        <span class="code-key">this</span>.<span class="code-fn">setImage</span>(<span class="code-type">CHARACTER_COLORS</span>[character]);
        <span class="code-key">this</span>.<span class="code-fn">setTitle</span>(<span class="code-str">\`CH\${channel}\\n\${character}\`</span>);
    }

    <span class="code-comment">// Property Inspector — 버튼별 파라미터 설정</span>
    <span class="code-fn">onDidReceiveSettings</span>(ev: <span class="code-type">DidReceiveSettingsEvent</span>) {
        <span class="code-key">const</span> { visible } = ev.payload.settings;
        <span class="code-comment">// 명시적 ON/OFF 가시성 토글</span>
        <span class="code-key">this</span>.osc.<span class="code-fn">send</span>(<span class="code-str">'/studio/overlay/visible'</span>, visible ? <span class="code-num">1</span> : <span class="code-num">0</span>);
    }
}`
    },
    tonemap3: {
        label: 'DNABLE — 3-Tonemapper Selector',
        lang: 'HLSL',
        desc: '초기 구성 — ToneCurveAmount 범위로 Film/GT7 CVM/Khronos PBR Neutral 톤매퍼를 선택. 지금은 전용 설정 항목으로 고르며, 캐릭터/배경 픽셀별 노출 분리는 정리했다',
        code: `<span class="code-comment">// ToneCurveAmount 범위로 톤매퍼 3종 분기</span>
<span class="code-key">float3</span> <span class="code-fn">ApplyToneCurve</span>(<span class="code-key">float3</span> Color, <span class="code-key">float</span> Amount) {
    <span class="code-key">if</span> (Amount &lt; <span class="code-num">1.0</span>)
        <span class="code-key">return</span> <span class="code-fn">FilmToneMap</span>(Color);              <span class="code-comment">// 0~1: UE Film</span>
    <span class="code-key">else if</span> (Amount &lt; <span class="code-num">2.0</span>)
        <span class="code-key">return</span> <span class="code-fn">GT7_CVM</span>(Color);                 <span class="code-comment">// 1~2: GT7 CVM</span>
    <span class="code-key">else</span>
        <span class="code-key">return</span> <span class="code-fn">KhronosPBRNeutral</span>(Color);       <span class="code-comment">// 2~3: PBR Neutral</span>
}

<span class="code-comment">// GT7 CVM: ICtCp 색공간에서 Chroma 보존</span>
<span class="code-key">float3</span> <span class="code-fn">GT7_CVM</span>(<span class="code-key">float3</span> RGB) {
    <span class="code-key">float3</span> ICtCp = <span class="code-fn">RGBtoICtCp</span>(RGB);
    ICtCp.x = <span class="code-fn">ConvergentShoulderCurve</span>(ICtCp.x);  <span class="code-comment">// 밝기만 압축</span>
    ICtCp.yz *= <span class="code-fn">ChromaFade</span>(ICtCp.x);            <span class="code-comment">// 하이라이트 채도 페이드</span>
    <span class="code-key">return</span> <span class="code-fn">ICtCptoRGB</span>(ICtCp);                 <span class="code-comment">// Hue 안정</span>
}

<span class="code-comment">// 픽셀별 노출 분리 (GBuffer ShadingModelID 판독)</span>
<span class="code-key">float</span> Exposure = (ShadingModelID == SHADINGMODEL_TOON)
    ? CharTonemapIntensity : BGTonemapIntensity;`
    },
    dolly: {
        label: 'DNABLE — Dolly Path Waypoint Camera',
        lang: 'C++',
        desc: '뷰포트에서 캡처한 웨이포인트를 선형 보간으로 재생하는 카메라 돌리. Loop/PingPong + FOV 보간',
        code: `<span class="code-type">void</span> <span class="code-type">UDollyPathComponent</span>::<span class="code-fn">CaptureWaypoint</span>() {
    <span class="code-type">FDollyWaypoint</span> WP;
    WP.Transform = <span class="code-fn">GetEditorViewportTransform</span>();  <span class="code-comment">// 에디터 카메라 → 웨이포인트</span>
    WP.FOV = CurrentFOV;
    <span class="code-fn">Modify</span>();                <span class="code-comment">// Undo 스택 등록</span>
    Waypoints.<span class="code-fn">Add</span>(WP);
}

<span class="code-type">void</span> <span class="code-type">UDollyPathComponent</span>::<span class="code-fn">TickPlayback</span>(<span class="code-type">float</span> Dt) {
    Progress += Dt * PlaybackSpeed / SegmentDuration;
    <span class="code-key">const</span> <span class="code-type">FDollyWaypoint</span>&amp; A = Waypoints[Index];
    <span class="code-key">const</span> <span class="code-type">FDollyWaypoint</span>&amp; B = Waypoints[Index + <span class="code-num">1</span>];

    <span class="code-comment">// 위치 Lerp + 회전 Slerp + FOV 보간</span>
    <span class="code-type">FVector</span> Pos = <span class="code-type">FMath</span>::<span class="code-fn">Lerp</span>(A.Location, B.Location, Progress);
    <span class="code-type">FQuat</span>  Rot = <span class="code-type">FQuat</span>::<span class="code-fn">Slerp</span>(A.Rotation, B.Rotation, Progress);
    <span class="code-fn">SetFOV</span>(<span class="code-type">FMath</span>::<span class="code-fn">Lerp</span>(A.FOV, B.FOV, Progress));

    <span class="code-key">if</span> (Progress &gt;= <span class="code-num">1.0f</span>) <span class="code-fn">AdvanceSegment</span>();  <span class="code-comment">// Stop/Loop/PingPong</span>
}`
    },
    channelhijack: {
        label: 'DNABLE — Toon Texture Channel Hijacking',
        lang: 'Workflow / HLSL',
        desc: '팀에서 쓰던 방식 — 접미사는 그대로 두고, 셰이더에서 Roughness→림라이트 / Specular→하이라이트로 재해석. 이후 엔진을 옮기면서 내가 전용 입력으로 분리해 원래 의미로 되돌렸다',
        code: `<span class="code-comment"># 텍스처 접미사는 표준 유지 (파이프라인 호환)</span>
_DIF  → sRGB ON   (Diffuse, 색 데이터)
_EMS  → sRGB ON   (Emissive)
_NOR _ROG _SPC _AO _ORM _MSK → sRGB OFF (데이터)

<span class="code-comment"># 그러나 셰이더 레벨에서 채널을 재해석 (하이재킹)</span>
_ROG (원래 Roughness)  → <span class="code-key">Rim Light Mask</span>로 사용
_SPC (원래 Specular)   → <span class="code-key">Highlight Mask</span>로 사용
_ORM 의 G채널          → Roughness 아님, Rim 데이터

<span class="code-comment">// 셰이더에서 재매핑</span>
<span class="code-key">half</span> RimMask       = Tex_ROG.<span class="code-fn">Sample</span>(uv).r;  <span class="code-comment">// not roughness</span>
<span class="code-key">half</span> HighlightMask = Tex_SPC.<span class="code-fn">Sample</span>(uv).r;  <span class="code-comment">// not specular</span>

<span class="code-comment"># 결과: DCC 파이프라인은 표준 PBR 접미사 그대로,</span>
<span class="code-comment">#       NPR 룩은 셰이더가 채널 의미만 바꿔 구현</span>`
    },
    dccplugin: {
        label: 'DNABLE — MotionBuilder Retarget Plugin',
        lang: 'Python',
        desc: 'MotionBuilder Python 플러그인 — 실시간 리타겟 세션 자동화. 장치 연결, 캐릭터 인식, 캐릭터 리그 불러오기, 리타겟을 한 번에 실행하고 발 각도는 캐릭터별로 조절',
        code: `<span class="code-key">from</span> pyfbsdk <span class="code-key">import</span> *

<span class="code-key">def</span> <span class="code-fn">auto_retarget</span>(source_fbx, target_char):
    <span class="code-comment"># 1) 모캡 FBX 임포트</span>
    <span class="code-fn">FBApplication</span>().<span class="code-fn">FileImport</span>(source_fbx, <span class="code-key">True</span>)

    <span class="code-comment"># 2) Characterize — 본 매핑 표준화</span>
    actor = <span class="code-fn">characterize_source</span>()      <span class="code-comment"># VICON/ARKit 스켈레톤</span>
    target = <span class="code-fn">get_character</span>(target_char)  <span class="code-comment"># VRM 캐릭터</span>

    <span class="code-comment"># 3) 리타겟 바인딩 + IK 블렌드</span>
    target.InputCharacter = actor
    target.InputActive = <span class="code-key">True</span>
    <span class="code-fn">apply_retarget_settings</span>(target,
        reach=<span class="code-num">1.0</span>, stiffness=<span class="code-num">0.3</span>, ik_blend=<span class="code-num">0.8</span>)

    <span class="code-comment"># 4) Control Rig 로 plot → FBX 익스포트</span>
    <span class="code-fn">plot_to_control_rig</span>(target)
    <span class="code-fn">export_fbx</span>(target, <span class="code-str">"UE_LiveLink"</span>)

<span class="code-comment"># SOP 강제: 네이밍/유닛/축 검증 후에만 익스포트</span>
<span class="code-key">if</span> <span class="code-fn">validate_sop</span>(target):
    <span class="code-fn">auto_retarget</span>(src, char)`
    },
    oscbus: {
        label: 'Broadcast — One-Way Switching Bus (PVW → CUT)',
        lang: 'TypeScript',
        desc: '카메라 키는 PVW arm 전용, 송출은 CUT 키만. 빈 PVW는 CUT 거부. 탈리는 소스 ID 정체 비교 + 전역 1회 구독 리페인트',
        code: `<span class="code-comment">// 카메라 · BLACK — 어떤 키도 프로그램을 직접 바꾸지 않는다</span>
<span class="code-key">function</span> <span class="code-fn">armPreview</span>(sourceId: <span class="code-type">string</span>) {
    <span class="code-fn">sendOSC</span>(<span class="code-str">'/bus/pvw/source'</span>, sourceId);
    <span class="code-fn">noteArmedSource</span>(sourceId);   <span class="code-comment">// 로컬 arm — 엔진 피드백이 없어도 CUT 이 살아있게</span>
}

<span class="code-key">class</span> <span class="code-type">CutAction</span> <span class="code-key">extends</span> <span class="code-type">SingletonAction</span> {
    <span class="code-fn">onKeyDown</span>() {
        <span class="code-key">if</span> (!<span class="code-fn">isPreviewArmed</span>()) <span class="code-key">return</span>;   <span class="code-comment">// 빈 PVW → 컷 거부</span>
        <span class="code-fn">sendOSC</span>(<span class="code-str">'/bus/program/take'</span>);
    }
}

<span class="code-comment">// 탈리 — 소스별 플래그(잔상 발생) 대신 "지금 나가는 건 누구인가" 하나를 비교</span>
<span class="code-fn">subscribeOnce</span>(<span class="code-str">'/bus/program/source'</span>, (programId) =&gt; {
    <span class="code-fn">repaintAll</span>((key) =&gt; key.id === programId ? <span class="code-type">PGM_RED</span>
                         : key.id === previewId ? <span class="code-type">PVW_GREEN</span>
                         : <span class="code-type">IDLE</span>);
});

<span class="code-comment">// 전송단 한 곳에만 fan-out — 기존 액션 전부가 자동 미러링</span>
<span class="code-key">function</span> <span class="code-fn">sendOSC</span>(addr: <span class="code-type">string</span>, ...args: <span class="code-type">OSCArg</span>[]) {
    <span class="code-fn">sendToHost</span>(primary, addr, args);
    <span class="code-key">for</span> (<span class="code-key">const</span> host <span class="code-key">of</span> <span class="code-type">SECONDARY_TARGETS</span>)
        <span class="code-key">try</span> { <span class="code-fn">sendToHost</span>(host, addr, args); } <span class="code-key">catch</span> (e) { <span class="code-fn">log</span>(e); }
    <span class="code-comment">// 세컨더리 실패는 primary 를 막지 않는다</span>
}`
    },
    teamserver: {
        label: 'Team Server — Atomic Conf Write',
        lang: 'PHP',
        desc: '계정 등록이 권한 파일을 파손하지 못하게: 읽기 실패·빈 파일 중단, 콜백 치환, 섹션 소실 검사, tmp → rename 원자 교체',
        code: `<span class="code-comment">// 읽기 — 실패(false)와 빈 파일은 "쓰지 않는다"</span>
<span class="code-key">function</span> <span class="code-fn">read_conf</span>(<span class="code-type">$path</span>) {
    <span class="code-type">$raw</span> = <span class="code-fn">file_get_contents</span>(<span class="code-type">$path</span>);
    <span class="code-key">if</span> (<span class="code-type">$raw</span> === <span class="code-key">false</span> || <span class="code-fn">trim</span>(<span class="code-type">$raw</span>) === <span class="code-str">''</span>) <span class="code-key">return</span> <span class="code-key">null</span>;
    <span class="code-key">return</span> <span class="code-type">$raw</span>;   <span class="code-comment">// null 이면 호출부가 즉시 중단 (원본 소실 방지)</span>
}

<span class="code-comment">// 삽입 — 정규식은 상단 주석의 "[users]" 문장에도 매치된다</span>
<span class="code-key">function</span> <span class="code-fn">insert_into_section</span>(<span class="code-type">$lines</span>, <span class="code-type">$section</span>, <span class="code-type">$entry</span>) {
    <span class="code-key">foreach</span> (<span class="code-type">$lines</span> <span class="code-key">as</span> <span class="code-type">$i</span> =&gt; <span class="code-type">$line</span>) {
        <span class="code-comment">// 줄 전체가 섹션 헤더일 때만 인정 — 주석 매치 원천 차단</span>
        <span class="code-key">if</span> (<span class="code-fn">rtrim</span>(<span class="code-type">$line</span>) === <span class="code-str">"[{$section}]"</span>) { <span class="code-type">$at</span> = <span class="code-fn">section_end</span>(<span class="code-type">$lines</span>, <span class="code-type">$i</span>); <span class="code-key">break</span>; }
    }
    <span class="code-key">return</span> <span class="code-fn">array_splice_preserve_eol</span>(<span class="code-type">$lines</span>, <span class="code-type">$at</span>, <span class="code-type">$entry</span>);
}

<span class="code-comment">// 치환 — 사용자 값이 역참조로 해석되지 않도록 콜백으로만</span>
<span class="code-type">$out</span> = <span class="code-fn">preg_replace_callback</span>(<span class="code-type">$pattern</span>,
    <span class="code-key">fn</span>(<span class="code-type">$m</span>) =&gt; <span class="code-type">$m</span>[<span class="code-num">1</span>] . <span class="code-type">$userValue</span>, <span class="code-type">$conf</span>);

<span class="code-comment">// 쓰기 — 백업 → 섹션 소실 검사 → tmp → rename(원자적)</span>
<span class="code-key">function</span> <span class="code-fn">write_conf</span>(<span class="code-type">$path</span>, <span class="code-type">$new</span>, <span class="code-type">$sections</span>) {
    <span class="code-fn">copy</span>(<span class="code-type">$path</span>, <span class="code-type">$path</span> . <span class="code-str">'.bak'</span>);
    <span class="code-key">foreach</span> (<span class="code-type">$sections</span> <span class="code-key">as</span> <span class="code-type">$s</span>)
        <span class="code-key">if</span> (<span class="code-fn">strpos</span>(<span class="code-type">$new</span>, <span class="code-str">"[{$s}]"</span>) === <span class="code-key">false</span>) <span class="code-key">return</span> <span class="code-key">false</span>;  <span class="code-comment">// 섹션 소실 → abort</span>

    <span class="code-type">$tmp</span> = <span class="code-type">$path</span> . <span class="code-str">'.tmp'</span>;
    <span class="code-fn">file_put_contents</span>(<span class="code-type">$tmp</span>, <span class="code-type">$new</span>);
    <span class="code-key">if</span> (@<span class="code-fn">rename</span>(<span class="code-type">$tmp</span>, <span class="code-type">$path</span>)) <span class="code-key">return</span> <span class="code-key">true</span>;
    <span class="code-comment">// rename 은 디렉토리 쓰기 권한이 필요 — 실패 시에만 직접 쓰기로 폴백</span>
    <span class="code-key">return</span> <span class="code-fn">file_put_contents</span>(<span class="code-type">$path</span>, <span class="code-type">$new</span>) !== <span class="code-key">false</span>;
}`
    },
};
