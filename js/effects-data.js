window.EFFECTS_DATA = {
  "categories": [
    {
      "id": "css-transitions",
      "nameKo": "CSS 전환 및 애니메이션",
      "nameEn": "CSS Transitions & Animations",
      "effects": [
        {"id": "fade-in-out", "nameKo": "페이드 인/아웃", "nameEn": "Fade In/Out", "description": "Element gradually appears or disappears", "descriptionKo": "투명도를 변경하여 요소가 서서히 나타나거나 사라집니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/fade-in-out.html"},
        {"id": "slide-in-out", "nameKo": "슬라이드 인/아웃", "nameEn": "Slide In/Out", "description": "Element slides from a direction", "descriptionKo": "요소가 특정 방향에서 미끄러지듯 나타나거나 사라집니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/slide-in-out.html"},
        {"id": "scale-up-down", "nameKo": "스케일 업/다운", "nameEn": "Scale Up/Down", "description": "Element grows or shrinks smoothly", "descriptionKo": "요소가 부드럽게 커지거나 작아집니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/scale-up-down.html"},
        {"id": "rotate", "nameKo": "회전 애니메이션", "nameEn": "Rotate Animation", "description": "Element spins on its axis", "descriptionKo": "요소가 축을 중심으로 회전합니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/rotate.html"},
        {"id": "bounce", "nameKo": "바운스", "nameEn": "Bounce", "description": "Element bounces like a ball", "descriptionKo": "요소가 공처럼 통통 튀어오릅니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/bounce.html"},
        {"id": "shake", "nameKo": "흔들기", "nameEn": "Shake/Wobble", "description": "Element shakes horizontally", "descriptionKo": "요소가 좌우로 빠르게 흔들립니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/shake.html"},
        {"id": "pulse", "nameKo": "펄스", "nameEn": "Pulse", "description": "Element rhythmically scales up and down", "descriptionKo": "요소가 리듬감 있게 커졌다 작아졌다 합니다", "tags": ["css", "basic"], "demo": "demos/css-transitions/pulse.html"},
        {"id": "flip", "nameKo": "플립", "nameEn": "Flip", "description": "Element rotates 180° on Y axis", "descriptionKo": "요소가 Y축으로 180도 뒤집어집니다", "tags": ["css"], "demo": "demos/css-transitions/flip.html"},
        {"id": "swing", "nameKo": "스윙", "nameEn": "Swing", "description": "Element swings like a pendulum", "descriptionKo": "요소가 시계추처럼 좌우로 흔들립니다", "tags": ["css"], "demo": "demos/css-transitions/swing.html"},
        {"id": "spring-elastic", "nameKo": "스프링/탄성", "nameEn": "Spring/Elastic", "description": "Overshoot and settle motion", "descriptionKo": "스프링처럼 튕기며 제자리로 돌아오는 모션", "tags": ["css"], "demo": "demos/css-transitions/spring-elastic.html"},
        {"id": "stagger", "nameKo": "시차 애니메이션", "nameEn": "Stagger Animation", "description": "Elements animate in sequence with delays", "descriptionKo": "여러 요소가 시간차를 두고 순차적으로 애니메이션됩니다", "tags": ["css"], "demo": "demos/css-transitions/stagger.html"},
        {"id": "keyframe-chain", "nameKo": "키프레임 체인", "nameEn": "Keyframe Chain", "description": "Multi-step animation with keyframe stages", "descriptionKo": "여러 단계의 키프레임으로 구성된 복합 애니메이션", "tags": ["css"], "demo": "demos/css-transitions/keyframe-chain.html"},
        {"id": "path-animation", "nameKo": "경로 애니메이션", "nameEn": "Path Animation", "description": "Element follows a curved path", "descriptionKo": "요소가 곡선 경로를 따라 이동합니다", "tags": ["css"], "demo": "demos/css-transitions/path-animation.html"},
        {"id": "state-transition", "nameKo": "상태 전환", "nameEn": "State Transition", "description": "Smooth transition between visual states", "descriptionKo": "두 가지 시각적 상태 사이를 부드럽게 전환합니다", "tags": ["css"], "demo": "demos/css-transitions/state-transition.html"}
      ]
    },
    {
      "id": "hover-effects",
      "nameKo": "호버 효과",
      "nameEn": "Hover Effects",
      "effects": [
        {"id": "color-swap", "nameKo": "컬러 스왑 호버", "nameEn": "Color Swap Hover", "description": "Colors change on hover", "descriptionKo": "마우스를 올리면 배경색과 텍스트 색이 변경됩니다", "tags": ["css", "basic"], "demo": "demos/hover-effects/color-swap.html"},
        {"id": "underline-slide", "nameKo": "밑줄 슬라이드", "nameEn": "Underline Slide", "description": "Animated underline slides in", "descriptionKo": "밑줄이 왼쪽에서 슬라이드되며 나타납니다", "tags": ["css"], "demo": "demos/hover-effects/underline-slide.html"},
        {"id": "background-fill", "nameKo": "배경 채우기 호버", "nameEn": "Background Fill Hover", "description": "Background fills from one direction", "descriptionKo": "배경색이 한 방향에서 채워지며 나타납니다", "tags": ["css"], "demo": "demos/hover-effects/background-fill.html"},
        {"id": "icon-motion", "nameKo": "아이콘 모션 호버", "nameEn": "Icon Motion Hover", "description": "Icon moves or morphs on hover", "descriptionKo": "마우스를 올리면 아이콘이 움직이거나 변형됩니다", "tags": ["css"], "demo": "demos/hover-effects/icon-motion.html"},
        {"id": "shadow-lift", "nameKo": "그림자 리프트", "nameEn": "Shadow Lift Hover", "description": "Element lifts with growing shadow", "descriptionKo": "요소가 떠오르며 그림자가 커집니다", "tags": ["css", "basic"], "demo": "demos/hover-effects/shadow-lift.html"},
        {"id": "border-draw", "nameKo": "보더 드로우", "nameEn": "Border Draw", "description": "Border draws around element", "descriptionKo": "테두리가 요소 주위를 그리며 나타납니다", "tags": ["css"], "demo": "demos/hover-effects/border-draw.html"},
        {"id": "image-zoom", "nameKo": "이미지 줌 호버", "nameEn": "Image Zoom Hover", "description": "Image zooms within container", "descriptionKo": "컨테이너 안에서 이미지가 확대됩니다", "tags": ["css", "basic"], "demo": "demos/hover-effects/image-zoom.html"},
        {"id": "tilt", "nameKo": "틸트/기울기 호버", "nameEn": "Tilt Hover", "description": "Element tilts toward cursor in 3D", "descriptionKo": "마우스 방향으로 요소가 3D로 기울어집니다", "tags": ["js", "interactive"], "demo": "demos/hover-effects/tilt.html"},
        {"id": "magnetic-button", "nameKo": "자기장 버튼", "nameEn": "Magnetic Button", "description": "Button pulls toward cursor", "descriptionKo": "버튼이 커서 방향으로 자석처럼 끌려갑니다", "tags": ["js", "interactive"], "demo": "demos/hover-effects/magnetic-button.html"},
        {"id": "glow", "nameKo": "글로우 호버", "nameEn": "Glow Hover", "description": "Soft glow aura on hover", "descriptionKo": "마우스를 올리면 부드러운 빛이 감싸듯 나타납니다", "tags": ["css"], "demo": "demos/hover-effects/glow.html"},
        {"id": "ripple", "nameKo": "리플 효과", "nameEn": "Ripple Effect", "description": "Material-design ripple from click", "descriptionKo": "클릭 지점에서 물결이 퍼져나갑니다", "tags": ["js", "interactive"], "demo": "demos/hover-effects/ripple.html"}
      ]
    },
    {
      "id": "scroll-effects",
      "nameKo": "스크롤 효과",
      "nameEn": "Scroll Effects",
      "effects": [
        {"id": "parallax", "nameKo": "패럴랙스", "nameEn": "Parallax Scrolling", "description": "Layers move at different speeds", "descriptionKo": "레이어들이 서로 다른 속도로 움직여 깊이감을 만듭니다", "tags": ["js"], "demo": "demos/scroll-effects/parallax.html"},
        {"id": "scroll-reveal-fade", "nameKo": "스크롤 페이드 인", "nameEn": "Scroll Reveal (Fade)", "description": "Elements fade in on scroll", "descriptionKo": "스크롤하면 요소가 서서히 나타납니다", "tags": ["css", "js"], "demo": "demos/scroll-effects/scroll-reveal-fade.html"},
        {"id": "scroll-reveal-slide", "nameKo": "스크롤 슬라이드 인", "nameEn": "Scroll Reveal (Slide)", "description": "Elements slide in on scroll", "descriptionKo": "스크롤하면 요소가 옆에서 슬라이드됩니다", "tags": ["css", "js"], "demo": "demos/scroll-effects/scroll-reveal-slide.html"},
        {"id": "sticky-header", "nameKo": "스티키 헤더", "nameEn": "Sticky Header", "description": "Header sticks to top", "descriptionKo": "스크롤하면 헤더가 상단에 고정됩니다", "tags": ["css"], "demo": "demos/scroll-effects/sticky-header.html"},
        {"id": "scroll-progress", "nameKo": "스크롤 진행 바", "nameEn": "Scroll Progress Bar", "description": "Progress bar shows scroll position", "descriptionKo": "페이지 상단에 스크롤 위치를 나타내는 진행 바가 표시됩니다", "tags": ["js"], "demo": "demos/scroll-effects/scroll-progress.html"},
        {"id": "horizontal-scroll", "nameKo": "수평 스크롤", "nameEn": "Horizontal Scroll Section", "description": "Vertical scroll drives horizontal movement", "descriptionKo": "세로 스크롤이 특정 섹션에서 가로 이동으로 변환됩니다", "tags": ["js"], "demo": "demos/scroll-effects/horizontal-scroll.html"},
        {"id": "scroll-snap", "nameKo": "스크롤 스냅", "nameEn": "Scroll Snap", "description": "Scroll snaps to sections", "descriptionKo": "스크롤이 정의된 섹션에 자동으로 맞춰집니다", "tags": ["css"], "demo": "demos/scroll-effects/scroll-snap.html"},
        {"id": "scroll-driven", "nameKo": "스크롤 기반 애니메이션", "nameEn": "Scroll-driven Animation", "description": "CSS scroll-timeline drives animation", "descriptionKo": "CSS 스크롤 타임라인으로 애니메이션 진행을 제어합니다", "tags": ["css"], "demo": "demos/scroll-effects/scroll-driven.html"},
        {"id": "text-highlight", "nameKo": "텍스트 하이라이트 스크롤", "nameEn": "Text Highlight on Scroll", "description": "Words highlight as you scroll", "descriptionKo": "스크롤하면 텍스트가 순차적으로 하이라이트됩니다", "tags": ["js"], "demo": "demos/scroll-effects/text-highlight.html"},
        {"id": "zoom-on-scroll", "nameKo": "줌 스크롤", "nameEn": "Zoom on Scroll", "description": "Element zooms as user scrolls", "descriptionKo": "스크롤에 따라 요소가 확대됩니다", "tags": ["js"], "demo": "demos/scroll-effects/zoom-on-scroll.html"},
        {"id": "counter-on-scroll", "nameKo": "카운터 스크롤", "nameEn": "Counter on Scroll", "description": "Numbers count up when visible", "descriptionKo": "섹션이 보이면 숫자가 0에서 목표값까지 올라갑니다", "tags": ["js"], "demo": "demos/scroll-effects/counter-on-scroll.html"},
        {"id": "infinite-scroll", "nameKo": "무한 스크롤", "nameEn": "Infinite Scroll", "description": "Content loads at the bottom", "descriptionKo": "하단에 도달하면 새로운 콘텐츠가 자동으로 추가됩니다", "tags": ["js"], "demo": "demos/scroll-effects/infinite-scroll.html"}
      ]
    },
    {
      "id": "text-effects",
      "nameKo": "텍스트 효과",
      "nameEn": "Text Effects",
      "effects": [
        {"id": "typewriter", "nameKo": "타이핑 효과", "nameEn": "Typewriter Effect", "description": "Text appears character by character", "descriptionKo": "텍스트가 한 글자씩 타이핑되듯 나타납니다", "tags": ["js"], "demo": "demos/text-effects/typewriter.html"},
        {"id": "glitch", "nameKo": "글리치 텍스트", "nameEn": "Glitch Text", "description": "Text distorts with RGB split", "descriptionKo": "텍스트가 RGB 분리와 함께 왜곡됩니다", "tags": ["css"], "demo": "demos/text-effects/glitch.html"},
        {"id": "gradient-text", "nameKo": "그라디언트 텍스트", "nameEn": "Gradient Text", "description": "Text with animated gradient fill", "descriptionKo": "텍스트에 애니메이션되는 그라디언트가 채워집니다", "tags": ["css"], "demo": "demos/text-effects/gradient-text.html"},
        {"id": "neon-glow", "nameKo": "네온 텍스트", "nameEn": "Neon Glow Text", "description": "Text glows like a neon sign", "descriptionKo": "네온사인처럼 빛나는 텍스트 효과", "tags": ["css"], "demo": "demos/text-effects/neon-glow.html"},
        {"id": "3d-text", "nameKo": "3D 텍스트", "nameEn": "3D Extruded Text", "description": "Text with layered shadow depth", "descriptionKo": "겹겹이 쌓인 그림자로 3D 깊이감을 만듭니다", "tags": ["css"], "demo": "demos/text-effects/3d-text.html"},
        {"id": "morphing-text", "nameKo": "텍스트 모핑", "nameEn": "Morphing Text", "description": "Text transitions between words", "descriptionKo": "텍스트가 부드럽게 다른 단어로 변합니다", "tags": ["js"], "demo": "demos/text-effects/morphing-text.html"},
        {"id": "text-scramble", "nameKo": "텍스트 스크램블", "nameEn": "Text Scramble", "description": "Characters shuffle before revealing", "descriptionKo": "글자가 무작위로 섞이다가 올바른 텍스트로 정렬됩니다", "tags": ["js"], "demo": "demos/text-effects/text-scramble.html"},
        {"id": "wave-text", "nameKo": "웨이브 텍스트", "nameEn": "Wave Text", "description": "Letters animate in a wave", "descriptionKo": "글자들이 파도처럼 물결 패턴으로 움직입니다", "tags": ["css"], "demo": "demos/text-effects/wave-text.html"},
        {"id": "text-mask", "nameKo": "텍스트 마스크", "nameEn": "Text Clip/Mask", "description": "Text reveals image through letters", "descriptionKo": "텍스트를 통해 영상이나 이미지가 보입니다", "tags": ["css"], "demo": "demos/text-effects/text-mask.html"},
        {"id": "split-text", "nameKo": "스플릿 텍스트", "nameEn": "Split Text Animation", "description": "Each letter animates independently", "descriptionKo": "각 글자가 개별적으로 애니메이션됩니다", "tags": ["js"], "demo": "demos/text-effects/split-text.html"},
        {"id": "number-counter", "nameKo": "카운터/숫자 증가", "nameEn": "Number Counter", "description": "Number animates to target value", "descriptionKo": "숫자가 0에서 목표값까지 증가 애니메이션됩니다", "tags": ["js"], "demo": "demos/text-effects/number-counter.html"},
        {"id": "marquee", "nameKo": "마르키/티커", "nameEn": "Marquee/Ticker", "description": "Text scrolls continuously", "descriptionKo": "텍스트가 수평으로 끊임없이 흐릅니다", "tags": ["css"], "demo": "demos/text-effects/marquee.html"},
        {"id": "text-stroke", "nameKo": "텍스트 스트로크", "nameEn": "Text Stroke/Outline", "description": "Text displayed as outlines", "descriptionKo": "텍스트가 외곽선만으로 표시됩니다", "tags": ["css"], "demo": "demos/text-effects/text-stroke.html"}
      ]
    },
    {
      "id": "background-effects",
      "nameKo": "배경 효과",
      "nameEn": "Background Effects",
      "effects": [
        {"id": "animated-gradient", "nameKo": "그라디언트 애니메이션", "nameEn": "Animated Gradient", "description": "Gradient colors shift and flow", "descriptionKo": "배경 그라디언트 색상이 부드럽게 변합니다", "tags": ["css"], "demo": "demos/background-effects/animated-gradient.html"},
        {"id": "mesh-gradient", "nameKo": "메쉬 그라디언트", "nameEn": "Mesh Gradient", "description": "Multi-point organic gradient", "descriptionKo": "여러 점에서 유기적으로 블렌딩되는 그라디언트", "tags": ["css"], "demo": "demos/background-effects/mesh-gradient.html"},
        {"id": "aurora", "nameKo": "오로라 배경", "nameEn": "Aurora Background", "description": "Northern-lights flowing colors", "descriptionKo": "오로라처럼 흐르는 빛의 색상 밴드", "tags": ["css"], "demo": "demos/background-effects/aurora.html"},
        {"id": "particles", "nameKo": "파티클 효과", "nameEn": "Particle Field", "description": "Floating dots that drift and connect", "descriptionKo": "떠다니는 점들이 연결되며 움직입니다", "tags": ["canvas", "js"], "demo": "demos/background-effects/particles.html"},
        {"id": "wave-background", "nameKo": "웨이브 배경", "nameEn": "Wave Background", "description": "Animated sine-wave layers", "descriptionKo": "사인파 형태의 물결이 겹겹이 움직입니다", "tags": ["canvas", "js"], "demo": "demos/background-effects/wave-background.html"},
        {"id": "blob", "nameKo": "블롭 애니메이션", "nameEn": "Blob Animation", "description": "Organic shapes that morph", "descriptionKo": "유기적인 형태가 천천히 변형되며 떠다닙니다", "tags": ["css"], "demo": "demos/background-effects/blob.html"},
        {"id": "noise-grain", "nameKo": "노이즈/그레인", "nameEn": "Noise/Grain Texture", "description": "Animated film grain overlay", "descriptionKo": "필름 그레인 같은 미세한 노이즈 오버레이", "tags": ["css"], "demo": "demos/background-effects/noise-grain.html"},
        {"id": "starfield", "nameKo": "스타필드", "nameEn": "Starfield", "description": "Stars creating warp speed", "descriptionKo": "별들이 관찰자를 향해 날아오는 워프 효과", "tags": ["canvas", "js"], "demo": "demos/background-effects/starfield.html"},
        {"id": "matrix-rain", "nameKo": "매트릭스 비", "nameEn": "Matrix Rain", "description": "Green characters falling", "descriptionKo": "매트릭스 영화처럼 초록색 문자가 떨어집니다", "tags": ["canvas", "js"], "demo": "demos/background-effects/matrix-rain.html"},
        {"id": "geometric-pattern", "nameKo": "기하학 패턴", "nameEn": "Geometric Pattern", "description": "Animated geometric shapes", "descriptionKo": "기하학적 도형들이 패턴을 이루며 움직입니다", "tags": ["canvas", "js"], "demo": "demos/background-effects/geometric-pattern.html"},
        {"id": "bokeh", "nameKo": "보케 효과", "nameEn": "Bokeh Effect", "description": "Blurred light circles floating", "descriptionKo": "흐릿한 빛의 원들이 배경에 떠다닙니다", "tags": ["css"], "demo": "demos/background-effects/bokeh.html"},
        {"id": "animated-grid", "nameKo": "그리드 배경", "nameEn": "Animated Grid", "description": "Grid lines with subtle glow", "descriptionKo": "격자 라인이 미세하게 빛나며 움직입니다", "tags": ["css"], "demo": "demos/background-effects/animated-grid.html"}
      ]
    },
    {
      "id": "3d-effects",
      "nameKo": "3D 효과",
      "nameEn": "3D Effects",
      "effects": [
        {"id": "card-flip", "nameKo": "3D 카드 플립", "nameEn": "3D Card Flip", "description": "Card flips to reveal back", "descriptionKo": "카드가 뒤집혀서 뒷면을 보여줍니다", "tags": ["css"], "demo": "demos/3d-effects/card-flip.html"},
        {"id": "carousel-3d", "nameKo": "3D 회전 카루셀", "nameEn": "3D Carousel", "description": "Circular 3D item carousel", "descriptionKo": "아이템들이 3D 원형으로 배치되어 회전합니다", "tags": ["css", "js"], "demo": "demos/3d-effects/carousel-3d.html"},
        {"id": "perspective-tilt", "nameKo": "원근 틸트", "nameEn": "Perspective Tilt", "description": "Element tilts following cursor", "descriptionKo": "커서 움직임에 따라 3D 원근감으로 기울어집니다", "tags": ["js", "interactive"], "demo": "demos/3d-effects/perspective-tilt.html"},
        {"id": "cube-rotation", "nameKo": "3D 큐브 회전", "nameEn": "3D Cube Rotation", "description": "Six-faced rotating cube", "descriptionKo": "6면의 큐브가 3D로 회전합니다", "tags": ["css"], "demo": "demos/3d-effects/cube-rotation.html"},
        {"id": "layered-parallax", "nameKo": "레이어 패럴랙스", "nameEn": "Layered Parallax 3D", "description": "Layers creating depth with mouse", "descriptionKo": "마우스 움직임에 따라 레이어들이 깊이감을 만듭니다", "tags": ["js", "interactive"], "demo": "demos/3d-effects/layered-parallax.html"},
        {"id": "3d-text-rotation", "nameKo": "3D 텍스트 회전", "nameEn": "3D Text Rotation", "description": "Text rotates in 3D space", "descriptionKo": "텍스트가 3D 공간에서 회전합니다", "tags": ["css"], "demo": "demos/3d-effects/3d-text-rotation.html"},
        {"id": "isometric-grid", "nameKo": "아이소메트릭 그리드", "nameEn": "Isometric Grid", "description": "CSS isometric projection", "descriptionKo": "CSS로 구현한 아이소메트릭 투시 그리드", "tags": ["css"], "demo": "demos/3d-effects/isometric-grid.html"}
      ]
    },
    {
      "id": "cursor-effects",
      "nameKo": "마우스/커서 효과",
      "nameEn": "Mouse/Cursor Effects",
      "effects": [
        {"id": "custom-cursor", "nameKo": "커스텀 커서", "nameEn": "Custom Cursor", "description": "Custom cursor replaces default", "descriptionKo": "기본 커서를 커스텀 디자인으로 교체합니다", "tags": ["js", "interactive"], "demo": "demos/cursor-effects/custom-cursor.html"},
        {"id": "cursor-trail", "nameKo": "커서 트레일", "nameEn": "Cursor Trail", "description": "Trail follows the cursor", "descriptionKo": "커서를 따라 파티클이나 도형의 잔상이 남습니다", "tags": ["js", "interactive"], "demo": "demos/cursor-effects/cursor-trail.html"},
        {"id": "spotlight", "nameKo": "스포트라이트 커서", "nameEn": "Spotlight Cursor", "description": "Light circle follows cursor", "descriptionKo": "어두운 오버레이 위로 커서를 따르는 빛 원이 있습니다", "tags": ["js", "interactive"], "demo": "demos/cursor-effects/spotlight.html"},
        {"id": "cursor-repel", "nameKo": "커서 리펠/그래비티", "nameEn": "Cursor Repel/Gravity", "description": "Elements react to cursor", "descriptionKo": "요소들이 커서에 밀려나거나 끌려옵니다", "tags": ["js", "interactive"], "demo": "demos/cursor-effects/cursor-repel.html"},
        {"id": "mouse-parallax", "nameKo": "마우스 패럴랙스", "nameEn": "Mouse Parallax", "description": "Layers shift with cursor position", "descriptionKo": "커서 위치에 따라 레이어들이 미세하게 이동합니다", "tags": ["js", "interactive"], "demo": "demos/cursor-effects/mouse-parallax.html"},
        {"id": "cursor-morphing", "nameKo": "커서 모핑", "nameEn": "Cursor Morphing", "description": "Cursor shape changes on elements", "descriptionKo": "요소 위에 올리면 커서 형태가 변합니다", "tags": ["js", "interactive"], "demo": "demos/cursor-effects/cursor-morphing.html"},
        {"id": "ink-spread", "nameKo": "잉크 번짐", "nameEn": "Ink Spread", "description": "Ink blot expands from click", "descriptionKo": "클릭 지점에서 잉크가 번지듯 퍼져나갑니다", "tags": ["canvas", "js"], "demo": "demos/cursor-effects/ink-spread.html"}
      ]
    },
    {
      "id": "loading-progress",
      "nameKo": "로딩 및 진행",
      "nameEn": "Loading & Progress",
      "effects": [
        {"id": "spinner", "nameKo": "스피너", "nameEn": "Spinner", "description": "Circular rotating indicator", "descriptionKo": "원형으로 회전하는 로딩 인디케이터", "tags": ["css", "basic"], "demo": "demos/loading-progress/spinner.html"},
        {"id": "progress-bar", "nameKo": "프로그레스 바", "nameEn": "Progress Bar", "description": "Horizontal filling bar", "descriptionKo": "수평 바가 채워지며 진행 상태를 표시합니다", "tags": ["css"], "demo": "demos/loading-progress/progress-bar.html"},
        {"id": "skeleton", "nameKo": "스켈레톤 로딩", "nameEn": "Skeleton Loading", "description": "Shimmering placeholder shapes", "descriptionKo": "콘텐츠 형태의 회색 플레이스홀더가 반짝입니다", "tags": ["css"], "demo": "demos/loading-progress/skeleton.html"},
        {"id": "dot-loader", "nameKo": "닷 로더", "nameEn": "Dot Loader", "description": "Bouncing dots in sequence", "descriptionKo": "점들이 순차적으로 튀어오르는 로딩 애니메이션", "tags": ["css", "basic"], "demo": "demos/loading-progress/dot-loader.html"},
        {"id": "logo-loader", "nameKo": "로고 로더", "nameEn": "Logo/Brand Loader", "description": "Brand-themed loading screen", "descriptionKo": "브랜드 테마의 애니메이션 로딩 화면", "tags": ["css"], "demo": "demos/loading-progress/logo-loader.html"},
        {"id": "circular-progress", "nameKo": "원형 프로그레스", "nameEn": "Circular Progress", "description": "Ring filling to show percentage", "descriptionKo": "원형 링이 채워지며 백분율을 표시합니다", "tags": ["css", "svg"], "demo": "demos/loading-progress/circular-progress.html"},
        {"id": "step-progress", "nameKo": "단계 프로그레스", "nameEn": "Step Progress", "description": "Multi-step progress indicator", "descriptionKo": "여러 단계의 진행 상태를 시각적으로 표시합니다", "tags": ["css", "js"], "demo": "demos/loading-progress/step-progress.html"}
      ]
    },
    {
      "id": "card-effects",
      "nameKo": "카드 및 컨테이너 효과",
      "nameEn": "Card & Container Effects",
      "effects": [
        {"id": "glassmorphism", "nameKo": "글래스모피즘", "nameEn": "Glassmorphism", "description": "Frosted glass with blur", "descriptionKo": "반투명 유리 질감에 블러 효과가 적용됩니다", "tags": ["css"], "demo": "demos/card-effects/glassmorphism.html"},
        {"id": "neumorphism", "nameKo": "뉴모피즘", "nameEn": "Neumorphism", "description": "Soft embossed UI shadows", "descriptionKo": "부드러운 양각/음각 그림자의 UI 스타일", "tags": ["css"], "demo": "demos/card-effects/neumorphism.html"},
        {"id": "claymorphism", "nameKo": "클레이모피즘", "nameEn": "Claymorphism", "description": "Soft 3D clay-like cards", "descriptionKo": "점토처럼 부드럽고 둥근 3D 카드 스타일", "tags": ["css"], "demo": "demos/card-effects/claymorphism.html"},
        {"id": "card-expand", "nameKo": "카드 확장", "nameEn": "Card Expand", "description": "Card expands to full view", "descriptionKo": "카드를 클릭하면 전체 상세 뷰로 확장됩니다", "tags": ["js", "interactive"], "demo": "demos/card-effects/card-expand.html"},
        {"id": "card-stack", "nameKo": "카드 스택", "nameEn": "Card Stack/Swipe", "description": "Stacked swipeable cards", "descriptionKo": "쌓인 카드를 Tinder처럼 스와이프합니다", "tags": ["js", "interactive"], "demo": "demos/card-effects/card-stack.html"},
        {"id": "holographic", "nameKo": "홀로그래픽 카드", "nameEn": "Holographic Card", "description": "Rainbow shimmer with angle", "descriptionKo": "마우스 각도에 따라 무지개빛 광택이 변합니다", "tags": ["js", "interactive"], "demo": "demos/card-effects/holographic.html"},
        {"id": "gradient-border", "nameKo": "보더 그라디언트", "nameEn": "Gradient Border", "description": "Animated gradient border", "descriptionKo": "카드 테두리에 애니메이션 그라디언트가 흐릅니다", "tags": ["css"], "demo": "demos/card-effects/gradient-border.html"},
        {"id": "brutalism", "nameKo": "브루탈리즘", "nameEn": "Brutalism Card", "description": "Bold shadows, raw aesthetic", "descriptionKo": "굵은 그림자와 두꺼운 테두리의 강렬한 스타일", "tags": ["css"], "demo": "demos/card-effects/brutalism.html"}
      ]
    },
    {
      "id": "navigation-layout",
      "nameKo": "네비게이션 및 레이아웃",
      "nameEn": "Navigation & Layout",
      "effects": [
        {"id": "hamburger-menu", "nameKo": "햄버거 메뉴", "nameEn": "Hamburger Menu", "description": "Icon morphs to X with menu", "descriptionKo": "세 줄 아이콘이 X로 변하며 메뉴가 슬라이드됩니다", "tags": ["css", "js"], "demo": "demos/navigation-layout/hamburger-menu.html"},
        {"id": "mega-menu", "nameKo": "메가 메뉴", "nameEn": "Mega Menu", "description": "Large multi-column dropdown", "descriptionKo": "다중 컬럼의 대형 드롭다운 메뉴", "tags": ["css", "js"], "demo": "demos/navigation-layout/mega-menu.html"},
        {"id": "sidebar-nav", "nameKo": "사이드바 내비", "nameEn": "Sidebar Navigation", "description": "Collapsible side panel", "descriptionKo": "접을 수 있는 사이드 패널 내비게이션", "tags": ["css", "js"], "demo": "demos/navigation-layout/sidebar-nav.html"},
        {"id": "tab-switching", "nameKo": "탭 전환", "nameEn": "Tab Switching", "description": "Animated content tabs", "descriptionKo": "탭 간에 콘텐츠가 애니메이션되며 전환됩니다", "tags": ["css", "js"], "demo": "demos/navigation-layout/tab-switching.html"},
        {"id": "accordion", "nameKo": "아코디언", "nameEn": "Accordion", "description": "Expandable content sections", "descriptionKo": "클릭하면 콘텐츠가 접히거나 펼쳐집니다", "tags": ["css", "js"], "demo": "demos/navigation-layout/accordion.html"},
        {"id": "modal-dialog", "nameKo": "모달/다이얼로그", "nameEn": "Modal/Dialog", "description": "Overlay dialog with animation", "descriptionKo": "오버레이 다이얼로그가 애니메이션과 함께 나타납니다", "tags": ["css", "js"], "demo": "demos/navigation-layout/modal-dialog.html"},
        {"id": "toast", "nameKo": "토스트 알림", "nameEn": "Toast/Notification", "description": "Slide-in auto-dismiss notification", "descriptionKo": "슬라이드되며 나타나고 자동으로 사라지는 알림", "tags": ["js"], "demo": "demos/navigation-layout/toast.html"},
        {"id": "tooltip", "nameKo": "툴팁", "nameEn": "Animated Tooltip", "description": "Context popup with animation", "descriptionKo": "부드러운 진입 애니메이션의 컨텍스트 팝업", "tags": ["css"], "demo": "demos/navigation-layout/tooltip.html"},
        {"id": "drawer", "nameKo": "드로어", "nameEn": "Drawer", "description": "Panel slides from edge", "descriptionKo": "화면 가장자리에서 패널이 슬라이드됩니다", "tags": ["css", "js"], "demo": "demos/navigation-layout/drawer.html"},
        {"id": "bottom-sheet", "nameKo": "바텀 시트", "nameEn": "Bottom Sheet", "description": "Sheet slides up from bottom", "descriptionKo": "모바일 스타일로 아래에서 올라오는 시트", "tags": ["js", "interactive"], "demo": "demos/navigation-layout/bottom-sheet.html"},
        {"id": "breadcrumbs", "nameKo": "브레드크럼", "nameEn": "Animated Breadcrumbs", "description": "Breadcrumb trail with effects", "descriptionKo": "전환 효과가 있는 경로 표시 내비게이션", "tags": ["css"], "demo": "demos/navigation-layout/breadcrumbs.html"},
        {"id": "split-screen", "nameKo": "스플릿 스크린", "nameEn": "Split Screen", "description": "Two halves expand on hover", "descriptionKo": "두 영역이 호버 시 확장/축소됩니다", "tags": ["css"], "demo": "demos/navigation-layout/split-screen.html"}
      ]
    },
    {
      "id": "image-effects",
      "nameKo": "이미지 및 미디어 효과",
      "nameEn": "Image & Media Effects",
      "effects": [
        {"id": "lightbox", "nameKo": "라이트박스", "nameEn": "Lightbox", "description": "Fullscreen image overlay", "descriptionKo": "이미지가 전체 화면 오버레이로 열립니다", "tags": ["js"], "demo": "demos/image-effects/lightbox.html"},
        {"id": "image-slider", "nameKo": "이미지 슬라이더", "nameEn": "Image Slider", "description": "Images cycle with transitions", "descriptionKo": "이미지들이 전환 효과와 함께 순환합니다", "tags": ["js"], "demo": "demos/image-effects/image-slider.html"},
        {"id": "ken-burns", "nameKo": "켄 번즈", "nameEn": "Ken Burns Effect", "description": "Slow pan and zoom on image", "descriptionKo": "정지 이미지에 천천히 팬과 줌이 적용됩니다", "tags": ["css"], "demo": "demos/image-effects/ken-burns.html"},
        {"id": "before-after", "nameKo": "비포/애프터", "nameEn": "Before/After Slider", "description": "Draggable comparison divider", "descriptionKo": "드래그 가능한 분할선으로 두 이미지를 비교합니다", "tags": ["js", "interactive"], "demo": "demos/image-effects/before-after.html"},
        {"id": "image-mask", "nameKo": "이미지 마스크", "nameEn": "Image Mask/Reveal", "description": "Image revealed through mask", "descriptionKo": "모양 마스크를 통해 이미지가 드러납니다", "tags": ["css"], "demo": "demos/image-effects/image-mask.html"},
        {"id": "image-glitch", "nameKo": "이미지 글리치", "nameEn": "Image Glitch", "description": "Image distorts with color split", "descriptionKo": "이미지가 색상 채널 분리와 함께 왜곡됩니다", "tags": ["css"], "demo": "demos/image-effects/image-glitch.html"},
        {"id": "duotone", "nameKo": "듀오톤", "nameEn": "Duotone Filter", "description": "Two-color filter on image", "descriptionKo": "이미지에 2색 필터가 적용됩니다", "tags": ["css"], "demo": "demos/image-effects/duotone.html"},
        {"id": "image-tilt", "nameKo": "이미지 틸트", "nameEn": "Image Tilt on Hover", "description": "Image tilts in 3D on hover", "descriptionKo": "마우스를 올리면 이미지가 3D로 기울어집니다", "tags": ["js", "interactive"], "demo": "demos/image-effects/image-tilt.html"}
      ]
    },
    {
      "id": "svg-animations",
      "nameKo": "SVG 애니메이션",
      "nameEn": "SVG & Shape Animations",
      "effects": [
        {"id": "line-drawing", "nameKo": "SVG 라인 드로잉", "nameEn": "SVG Line Drawing", "description": "Path draws itself stroke by stroke", "descriptionKo": "SVG 패스가 스트로크 단위로 그려집니다", "tags": ["svg", "css"], "demo": "demos/svg-animations/line-drawing.html"},
        {"id": "svg-morphing", "nameKo": "SVG 모핑", "nameEn": "SVG Morphing", "description": "Shape transforms into another", "descriptionKo": "한 도형이 다른 도형으로 부드럽게 변합니다", "tags": ["svg", "js"], "demo": "demos/svg-animations/svg-morphing.html"},
        {"id": "animated-icons", "nameKo": "아이콘 애니메이션", "nameEn": "Animated Icons", "description": "Icons with micro-animations", "descriptionKo": "인터랙션 시 아이콘에 미세한 애니메이션이 적용됩니다", "tags": ["svg", "css"], "demo": "demos/svg-animations/animated-icons.html"},
        {"id": "orbit", "nameKo": "오비트", "nameEn": "Orbit Animation", "description": "Objects orbit a center point", "descriptionKo": "오브젝트들이 중심점을 기준으로 궤도 운동합니다", "tags": ["css"], "demo": "demos/svg-animations/orbit.html"},
        {"id": "wave-divider", "nameKo": "웨이브 디바이더", "nameEn": "Wave Section Divider", "description": "Animated wave between sections", "descriptionKo": "페이지 섹션 사이의 애니메이션 물결 구분선", "tags": ["svg", "css"], "demo": "demos/svg-animations/wave-divider.html"},
        {"id": "logo-animation", "nameKo": "로고 애니메이션", "nameEn": "Logo Animation", "description": "Logo assembles from parts", "descriptionKo": "로고가 파츠별로 조립되며 나타납니다", "tags": ["svg", "css"], "demo": "demos/svg-animations/logo-animation.html"}
      ]
    },
    {
      "id": "canvas-effects",
      "nameKo": "캔버스 효과",
      "nameEn": "Canvas Effects",
      "effects": [
        {"id": "particle-network", "nameKo": "파티클 네트워크", "nameEn": "Particle Network", "description": "Connected particles forming mesh", "descriptionKo": "파티클들이 연결되어 그물 같은 네트워크를 형성합니다", "tags": ["canvas", "js"], "demo": "demos/canvas-effects/particle-network.html"},
        {"id": "fireworks-confetti", "nameKo": "폭죽/컨펫티", "nameEn": "Fireworks/Confetti", "description": "Burst of colorful particles", "descriptionKo": "컬러풀한 파티클이 폭죽처럼 터집니다", "tags": ["canvas", "js"], "demo": "demos/canvas-effects/fireworks-confetti.html"},
        {"id": "water-ripple", "nameKo": "물결 효과", "nameEn": "Water Ripple", "description": "Ripple distortion on click", "descriptionKo": "클릭하면 물결 모양의 왜곡이 퍼져나갑니다", "tags": ["canvas", "js", "interactive"], "demo": "demos/canvas-effects/water-ripple.html"},
        {"id": "metaballs", "nameKo": "메타볼", "nameEn": "Metaballs", "description": "Blobs that merge together", "descriptionKo": "블롭들이 가까이 가면 서로 합쳐집니다", "tags": ["canvas", "js"], "demo": "demos/canvas-effects/metaballs.html"},
        {"id": "smoke-fog", "nameKo": "연기/안개", "nameEn": "Smoke/Fog", "description": "Wispy smoke particles", "descriptionKo": "연기처럼 흩날리는 파티클이 떠다닙니다", "tags": ["canvas", "js"], "demo": "demos/canvas-effects/smoke-fog.html"},
        {"id": "drawing-canvas", "nameKo": "드로잉 캔버스", "nameEn": "Drawing Canvas", "description": "Free-draw with mouse", "descriptionKo": "마우스나 터치로 자유롭게 그림을 그립니다", "tags": ["canvas", "js", "interactive"], "demo": "demos/canvas-effects/drawing-canvas.html"},
        {"id": "gravity-balls", "nameKo": "그래비티 볼", "nameEn": "Gravity Balls", "description": "Balls with physics simulation", "descriptionKo": "공들이 중력과 반발로 물리 시뮬레이션됩니다", "tags": ["canvas", "js", "interactive"], "demo": "demos/canvas-effects/gravity-balls.html"}
      ]
    },
    {
      "id": "interaction-gesture",
      "nameKo": "인터랙션 및 제스처",
      "nameEn": "Interaction & Gesture",
      "effects": [
        {"id": "drag-and-drop", "nameKo": "드래그 앤 드롭", "nameEn": "Drag and Drop", "description": "Draggable reorderable elements", "descriptionKo": "요소를 드래그해서 순서를 변경할 수 있습니다", "tags": ["js", "interactive"], "demo": "demos/interaction-gesture/drag-and-drop.html"},
        {"id": "swipe-actions", "nameKo": "스와이프 액션", "nameEn": "Swipe Actions", "description": "Swipe to reveal actions", "descriptionKo": "카드를 스와이프하면 숨겨진 액션이 나타납니다", "tags": ["js", "interactive"], "demo": "demos/interaction-gesture/swipe-actions.html"},
        {"id": "pinch-zoom", "nameKo": "핀치 줌", "nameEn": "Pinch to Zoom", "description": "Touch gesture zooming", "descriptionKo": "터치 제스처로 이미지를 확대/축소합니다", "tags": ["js", "interactive"], "demo": "demos/interaction-gesture/pinch-zoom.html"},
        {"id": "pull-to-refresh", "nameKo": "풀 투 리프레시", "nameEn": "Pull to Refresh", "description": "Pull down to refresh", "descriptionKo": "아래로 당기면 새로고침 애니메이션이 실행됩니다", "tags": ["js", "interactive"], "demo": "demos/interaction-gesture/pull-to-refresh.html"},
        {"id": "long-press", "nameKo": "롱 프레스", "nameEn": "Long Press", "description": "Hold triggers action with ring", "descriptionKo": "길게 누르면 진행 링과 함께 액션이 실행됩니다", "tags": ["js", "interactive"], "demo": "demos/interaction-gesture/long-press.html"},
        {"id": "double-tap-like", "nameKo": "더블 탭 좋아요", "nameEn": "Double Tap Like", "description": "Instagram-style heart animation", "descriptionKo": "더블 탭하면 인스타그램 스타일의 하트가 나타납니다", "tags": ["js", "interactive"], "demo": "demos/interaction-gesture/double-tap-like.html"}
      ]
    },
    {
      "id": "page-transitions",
      "nameKo": "페이지 및 테마 전환",
      "nameEn": "Page & Theme Transitions",
      "effects": [
        {"id": "view-transition", "nameKo": "페이지 전환", "nameEn": "View Transition", "description": "Smooth animated page transition", "descriptionKo": "페이지 간 부드러운 애니메이션 전환", "tags": ["css", "js"], "demo": "demos/page-transitions/view-transition.html"},
        {"id": "dark-mode-toggle", "nameKo": "다크 모드 전환", "nameEn": "Dark Mode Toggle", "description": "Smooth theme transition", "descriptionKo": "애니메이션과 함께 부드러운 테마 전환", "tags": ["css", "js"], "demo": "demos/page-transitions/dark-mode-toggle.html"},
        {"id": "fade-route", "nameKo": "페이드 라우트", "nameEn": "Fade Route", "description": "Content cross-fades", "descriptionKo": "콘텐츠가 크로스페이드되며 전환됩니다", "tags": ["css", "js"], "demo": "demos/page-transitions/fade-route.html"},
        {"id": "clip-path-transition", "nameKo": "클립 패스 전환", "nameEn": "Clip-Path Transition", "description": "Circle wipe reveals new page", "descriptionKo": "원형이나 다각형 와이프로 새 페이지가 드러납니다", "tags": ["css"], "demo": "demos/page-transitions/clip-path-transition.html"},
        {"id": "confetti-celebration", "nameKo": "컨펫티 축하", "nameEn": "Confetti Celebration", "description": "Confetti burst for success", "descriptionKo": "성공 시 컨펫티가 터지는 축하 효과", "tags": ["canvas", "js"], "demo": "demos/page-transitions/confetti-celebration.html"}
      ]
    },
    {
      "id": "applied-effects",
      "nameKo": "응용 연출 (프로 패턴)",
      "nameEn": "Applied Effects (Pro Patterns)",
      "effects": [
        {"id": "hero-cinematic", "nameKo": "시네마틱 히어로", "nameEn": "Cinematic Hero Section", "description": "Particle bg + gradient text + scroll CTA", "descriptionKo": "파티클 배경 + 그라디언트 텍스트 + 스크롤 유도가 결합된 영화적 히어로 섹션", "tags": ["canvas", "css", "js"], "demo": "demos/applied-effects/hero-cinematic.html"},
        {"id": "product-showcase", "nameKo": "프로덕트 쇼케이스", "nameEn": "Product Showcase", "description": "3D tilt + glassmorphism + glow hover", "descriptionKo": "3D 틸트 + 글래스모피즘 + 글로우가 합쳐진 제품 소개 카드", "tags": ["js", "css", "interactive"], "demo": "demos/applied-effects/product-showcase.html"},
        {"id": "scroll-storytelling", "nameKo": "스크롤 스토리텔링", "nameEn": "Scroll Storytelling", "description": "Scroll-driven reveal + parallax + counter", "descriptionKo": "스크롤에 따라 텍스트/이미지가 순차적으로 드러나는 스토리텔링 페이지", "tags": ["js", "css"], "demo": "demos/applied-effects/scroll-storytelling.html"},
        {"id": "pricing-table", "nameKo": "프라이싱 테이블", "nameEn": "Animated Pricing Table", "description": "Toggle + stagger + gradient border + lift", "descriptionKo": "월/연 토글 + 시차 등장 + 그라디언트 보더의 가격 비교 테이블", "tags": ["css", "js"], "demo": "demos/applied-effects/pricing-table.html"},
        {"id": "portfolio-gallery", "nameKo": "포트폴리오 갤러리", "nameEn": "Portfolio Gallery", "description": "Filter + stagger + zoom + lightbox", "descriptionKo": "카테고리 필터 + 시차 애니메이션 + 줌 호버 + 라이트박스가 결합된 갤러리", "tags": ["js", "css", "interactive"], "demo": "demos/applied-effects/portfolio-gallery.html"},
        {"id": "dashboard-widgets", "nameKo": "대시보드 위젯", "nameEn": "Dashboard Widgets", "description": "Glassmorphism + counter + progress + skeleton", "descriptionKo": "글래스모피즘 카드 + 카운터 + 프로그레스 + 스켈레톤이 합쳐진 대시보드", "tags": ["css", "js"], "demo": "demos/applied-effects/dashboard-widgets.html"},
        {"id": "splash-screen", "nameKo": "스플래시 스크린", "nameEn": "Splash/Loading Screen", "description": "Logo draw + particles + progress + page reveal", "descriptionKo": "로고 드로잉 + 파티클 + 프로그레스 바 + 페이지 전환이 합쳐진 로딩 화면", "tags": ["css", "canvas", "js"], "demo": "demos/applied-effects/splash-screen.html"},
        {"id": "testimonial-carousel", "nameKo": "후기 캐러셀", "nameEn": "Testimonial Carousel", "description": "Card stack + swipe + auto-play + glassmorphism", "descriptionKo": "카드 스택 + 스와이프 + 자동 재생 + 글래스 카드의 고객 후기 슬라이더", "tags": ["js", "css", "interactive"], "demo": "demos/applied-effects/testimonial-carousel.html"},
        {"id": "interactive-cta", "nameKo": "인터랙티브 CTA", "nameEn": "Interactive CTA Section", "description": "Magnetic button + ripple + confetti + gradient border", "descriptionKo": "자기장 버튼 + 리플 + 컨펫티 + 그라디언트 보더가 합쳐진 행동 유도 섹션", "tags": ["js", "canvas", "interactive"], "demo": "demos/applied-effects/interactive-cta.html"},
        {"id": "onboarding-flow", "nameKo": "온보딩 플로우", "nameEn": "Onboarding Flow", "description": "Step progress + page transition + stagger + illustration", "descriptionKo": "단계 프로그레스 + 페이지 전환 + 시차 애니메이션의 온보딩 화면", "tags": ["css", "js"], "demo": "demos/applied-effects/onboarding-flow.html"}
      ]
    }
  ]
};
