# Gate Portfolio

웹 퍼블리셔 김예빈의 포트폴리오 사이트입니다. 메인 페이지(Gate)와 전체 프로젝트 목록(Work) 두 페이지로 구성됩니다.

- 배포: https://ckrong123-web.github.io/gate/

## 기술 스택

- React 18, Vite 6
- SCSS
- GSAP, motion, locomotive-scroll (스크롤·인터랙션)
- Swiper (프로젝트 슬라이더)
- react-router-dom

## 폴더 구조

```
src/
  page/        Gate(메인), Work(프로젝트 목록)
  component/   Header, Card, LayerPopup 등 공통 컴포넌트
  popup/       프로젝트별 상세 팝업
  hook/        useLayerPopup, useDeviceBreakpoint 등
  context/     PopupProvider
  icon/        SVG 아이콘 컴포넌트
  assets/      이미지, 폰트, SCSS
```

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 빌드
npm run deploy   # GitHub Pages 배포 (gh-pages)
```