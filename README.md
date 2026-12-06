# 우리 학교 ai 쇼룸 pop존

검정 배경의 모바일 사진 갤러리. 사진 30장, 원본 보기·다운로드, 마우스 휠·핀치 확대, 드래그 이동, 좌우 넘기기, 전체 화면을 지원합니다. 외부 라이브러리나 서버가 필요 없습니다.

## GitHub Pages 배포

1. GitHub에서 새 저장소(예: `school-ai-pop-gallery`)를 만듭니다.
2. 이 폴더의 전체 내용을 저장소의 `main` 브랜치에 올립니다. `dist` 폴더와 `.github/workflows/pages.yml`을 포함해야 합니다.
3. 저장소의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 선택합니다.
4. **Actions → Deploy gallery to GitHub Pages → Run workflow**를 누릅니다. 이후 `main` 브랜치에 올리는 변경은 자동 배포됩니다.
5. 작업이 완료되면 **Settings → Pages**에 표시되는 주소를 엽니다.

Git을 사용하는 경우, 이 폴더에서 다음을 실행하세요. `YOUR_USERNAME`은 본인의 GitHub 아이디로 바꿉니다.

```powershell
git init -b main
git add .
git commit -m "Create school AI pop gallery"
git remote add origin https://github.com/YOUR_USERNAME/school-ai-pop-gallery.git
git push -u origin main
```

## PC에서 바로 보기

`dist/index.html`을 더블 클릭하면 로컬에서도 동작합니다. 웹사이트와 동일하게 테스트하려면 Python이 설치된 PC에서 아래 명령을 실행하고 `http://localhost:4173`에 접속합니다.

```powershell
python -m http.server 4173 --directory dist
```

## 사진과 원본 보존

- `dist/originals`: ZIP 속 원본 JPG 30장. 재압축·리사이즈 없이 그대로 포함합니다.
- `dist/thumbs`: 목록에만 사용하는 작은 WebP 미리보기입니다.
- `dist/photos.js`: 사진 목록, 원본 크기, 파일 용량, SHA-256 해시입니다.
- 사진을 열면 원본 JPG를 불러옵니다. 다운로드도 같은 원본 파일을 받습니다.
- 갤러리의 정사각형 미리보기는 일부 잘려 보이지만, 사진을 누르면 전체 화면 비율로 표시합니다.
- 뷰어의 100%는 화면에 맞춘 크기이며, ‘원본 크기’는 사진 1픽셀을 화면의 CSS 1픽셀 크기로 표시합니다. 확대는 최대 12배입니다.
- PC: 휠/더블클릭 확대, 드래그 이동, 방향키 이전·다음, Escape 닫기.
- 모바일: 핀치/두 번 탭 확대, 드래그 이동, 기본 배율에서 좌우 스와이프.

배포 전 별도의 빌드나 패키지 설치는 필요 없습니다. 모든 경로는 상대 경로이므로 GitHub Pages 프로젝트 주소에서도 동작합니다.
