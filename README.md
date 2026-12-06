# 우리 학교 ai 쇼룸 pop존

사이트: https://cndgusrla-cell.github.io/school-ai-pop-gallery/

검정 배경의 모바일 사진 갤러리. 원본 사진 30장, 원본 다운로드, 휠·핀치 확대, 드래그 이동, 좌우 넘기기, 전체 화면을 지원합니다.

## 원본 사진 보관과 배포

원본 사진은 `photos-v1` GitHub Release의 `photos.zip`에 보관합니다. GitHub 웹 파일 업로드 제한을 피하면서 원본 바이트를 그대로 유지합니다. `dist/thumbs`에는 빠른 목록 표시를 위한 WebP 미리보기 30장이 있습니다.

GitHub Actions는 배포할 때 Release ZIP을 다운로드하고 `scripts/prepare-photos.py`로 ZIP과 JPG 30장의 SHA-256을 검증한 뒤 `dist/originals`에 복원합니다. 완성된 `dist` 전체를 GitHub Pages에 배포합니다. 사이트의 사진 보기와 다운로드는 모두 복원한 원본 JPG를 사용합니다.

- 원본: https://github.com/cndgusrla-cell/school-ai-pop-gallery/releases/tag/photos-v1
- 배포: `.github/workflows/pages.yml`
- 사진 목록·원본 크기·해시: `dist/photos.js`
- `main`에 변경을 올리면 자동 배포됩니다. Actions에서 수동 실행도 가능합니다.
- Settings → Pages의 Source는 GitHub Actions로 설정되어 있습니다.

## PC에서 실행

저장소를 내려받은 뒤 Release의 `photos.zip`을 같은 폴더에 다운로드합니다.

```powershell
python scripts/prepare-photos.py photos.zip
python -m http.server 4173 --directory dist
```

http://localhost:4173 에서 볼 수 있습니다. 의존성 설치나 빌드는 필요 없습니다.

## 조작

- PC: 사진 클릭, 휠·더블클릭 확대, 드래그 이동, 방향키 이전·다음, Escape 닫기.
- 모바일: 핀치·두 번 탭 확대, 드래그 이동, 기본 배율에서 좌우 스와이프.
- 원본 다운로드: 사진을 연 뒤 ‘원본 다운로드’.
- 뷰어의 100%는 화면에 맞춘 크기이며, ‘원본 크기’는 원본 1픽셀을 화면의 CSS 1픽셀로 표시합니다. 최대 12배 확대를 지원합니다.
- 목록은 정사각형으로 일부 잘려 보이며, 사진을 열면 전체 비율로 표시됩니다.
