document.addEventListener('DOMContentLoaded', () => {

    // --- 공통 기능: 네비게이션 활성 상태 표시 ---
    const navLinks = document.querySelectorAll('.main-nav a');
    const currentPage = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        // href 속성이 현재 페이지와 일치하거나, 홈 페이지(index.html 또는 "")일 경우 active 클래스 추가
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });

    // --- AI 분석기 페이지 스크립트 ---
    if (document.getElementById('analyze-button')) {
        const dreamInput = document.getElementById('dream-input');
        const analyzeButton = document.getElementById('analyze-button');
        const resultContainer = document.getElementById('result-container');
        const resultText = document.getElementById('result-text');
        const loadingIndicator = document.getElementById('loading-indicator');
        const upgradePrompt = document.getElementById('upgrade-prompt');

        const FREE_ANALYSIS_LIMIT = 3;

        // 페이지 로드 시, 사용자의 분석 횟수 확인 및 UI 상태 결정
        const checkAnalysisCount = () => {
            let analysisCount = parseInt(localStorage.getItem('analysisCount') || '0');

            if (analysisCount >= FREE_ANALYSIS_LIMIT) {
                dreamInput.disabled = true;
                dreamInput.placeholder = '무료 분석 횟수를 모두 사용하셨습니다. 프리미엄 플랜을 이용해주세요.';
                analyzeButton.disabled = true;
                analyzeButton.textContent = '업그레이드 필요';
                upgradePrompt.style.display = 'block';
                resultContainer.style.display = 'none';
            }
        };

        analyzeButton.addEventListener('click', () => {
            const dream = dreamInput.value;
            let analysisCount = parseInt(localStorage.getItem('analysisCount') || '0');

            if (analysisCount >= FREE_ANALYSIS_LIMIT) {
                checkAnalysisCount(); // 혹시 모를 상황에 대비해 다시 한번 체크
                return;
            }

            if (!dream.trim()) {
                alert('꿈 내용을 입력해주세요.');
                return;
            }

            loadingIndicator.style.display = 'block';
            resultContainer.style.display = 'none';

            // 목업 기능으로 분석 결과 표시
            setTimeout(() => {
                const mockAnalysis = "이것은 AI가 생성한 꿈 분석 결과의 예시입니다. 더 깊고 개인화된 분석을 원하신다면 프리미엄 플랜을 고려해보세요. 입력하신 내용: " + dream;
                
                loadingIndicator.style.display = 'none';
                resultText.textContent = mockAnalysis;
                resultContainer.style.display = 'block';

                // 분석 횟수 증가 및 저장
                analysisCount++;
                localStorage.setItem('analysisCount', analysisCount);

                // 횟수 체크 및 UI 업데이트
                checkAnalysisCount();

            }, 1500);
        });

        // 페이지가 처음 로드될 때 실행
        checkAnalysisCount();
    }
});
