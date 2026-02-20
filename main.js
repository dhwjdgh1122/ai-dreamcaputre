document.addEventListener('DOMContentLoaded', () => {

    // --- 공통 기능: 네비게이션 활성 상태 표시 ---
    const navLinks = document.querySelectorAll('.main-nav a');
    const currentPage = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });

    // --- AI 꿈 분석기 페이지 기능 (ai-analyzer.html) ---
    const dreamForm = document.getElementById('dream-form');
    if (dreamForm) {
        const dreamInput = document.getElementById('dream-input');
        const resultContainer = document.getElementById('analysis-result-container');
        const resultContent = document.getElementById('analysis-result-content');

        dreamForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const dreamText = dreamInput.value.trim().toLowerCase();

            if (dreamText === '') {
                alert('꿈 내용을 입력해주세요.');
                dreamInput.focus();
                return;
            }

            resultContainer.style.display = 'block';
            resultContent.innerHTML = '<p>AI가 꿈을 분석하고 있습니다. 잠시만 기다려주세요...</p>';
            
            setTimeout(() => {
                let analysis = '';

                if (dreamText.includes('뱀')) {
                    analysis = `
                        <p><strong>상징 분석:</strong> 꿈속의 뱀, 특히 황금색 뱀은 강력한 상징입니다. 황금색은 부, 지혜, 영적 성장을 나타내며, 뱀 자체는 치유, 재생, 숨겨진 에너지, 그리고 변화의 상징으로 해석될 수 있습니다.</p>
                        <p><strong>상황 분석:</strong> 뱀이 당신을 공격하지 않고 그저 쳐다보기만 했다는 점은 매우 중요합니다. 이는 당신이 현재 삶의 중요한 변화나 새로운 기회를 앞두고 있으며, 이를 두려워하기보다는 차분히 마주하고 관찰하고 있음을 시사합니다. 이 변화는 당신에게 긍정적인 부와 성장을 가져다줄 잠재력을 가지고 있습니다.</p>
                        <p><strong>심리적 해석:</strong> 이 꿈은 당신의 무의식이 스스로의 잠재력과 마주하고 있음을 보여줍니다. 내면에 숨겨진 강력한 에너지를 인지하고 있으며, 이를 통제하고 긍정적인 방향으로 이끌어갈 준비가 되어가고 있는 상태일 수 있습니다. 자신감을 가지고 앞으로 나아가세요.</p>
                    `;
                } else if (dreamText.includes('나는 꿈') || dreamText.includes('하늘을 날다')) {
                    analysis = `
                        <p><strong>상징 분석:</strong> 하늘을 나는 꿈은 대표적인 길몽 중 하나로, 자유, 해방감, 높은 이상, 그리고 통제력을 상징합니다.</p>
                        <p><strong>상황 분석:</strong> 꿈에서 자유롭게 하늘을 날았다면, 이는 현재 당신이 겪고 있는 문제나 제약에서 벗어나고 싶은 강한 욕구를 반영하거나, 실제로 상황이 당신에게 유리하게 풀리고 있음을 의미할 수 있습니다.</p>
                        <p><strong>심리적 해석:</strong> 이 꿈은 자신감과 성취감이 고조된 심리 상태를 보여줍니다. 스스로의 능력에 대한 믿음이 강해지고 있으며, 목표를 향해 나아갈 준비가 되어있음을 나타냅니다. 긍정적인 마음으로 현재의 일들을 추진해나가기 좋은 시기입니다.</p>
                    `;
                } else if (dreamText.includes('똥') || dreamText.includes('대변')) {
                     analysis = `
                        <p><strong>상징 분석:</strong> 똥, 대변 꿈은 전통적으로 매우 강력한 길몽으로, 재물과 풍요를 상징합니다. 똥의 양이 많을수록 더 큰 재물이 들어올 것을 암시합니다.</p>
                        <p><strong>상황 분석:</strong> 몸에 똥이 묻거나, 똥을 밟거나, 똥더미에 파묻히는 등 똥과 직접적으로 접촉하는 꿈은 예상치 못한 큰 행운이나 사업의 성공, 투자 수익 등을 의미할 수 있습니다.</p>
                        <p><strong>심리적 해석:</strong> 심리적으로 이 꿈은 억압되었던 감정의 해소나 창의적인 에너지의 발산을 나타내기도 합니다. 당신 안의 잠재력이 곧 현실 세계에서 물질적인 결과물로 나타날 수 있음을 의미합니다.</p>
                    `;
                } else if (dreamText.includes('떨어지는') || dreamText.includes('추락')) {
                     analysis = `
                        <p><strong>상징 분석:</strong> 떨어지는 꿈은 가장 흔한 꿈 유형 중 하나로, 주로 불안감, 통제력 상실, 실패에 대한 두려움을 상징합니다.</p>
                        <p><strong>상황 분석:</strong> 끝없이 떨어지는 느낌은 현재 진행 중인 일이나 관계에서 느끼는 불안정함을 반영합니다. 만약 떨어지다 땅에 부딪혔다면, 이는 현실에서의 좌절이나 어려움을 의미할 수 있지만, 안전하게 착지했다면 위기를 극복할 수 있음을 암시합니다.</p>
                        <p><strong>심리적 해석:</strong> 이 꿈은 당신의 잠재의식이 현재 삶의 어떤 영역(직장, 관계, 학업 등)에서 기반을 잃고 있다고 느끼고 있음을 보내는 신호입니다. 스스로를 지지하고 안정감을 찾을 수 있는 방법을 모색해볼 시기입니다.</p>
                    `;
                } else if (dreamText.includes('돼지')) {
                     analysis = `
                        <p><strong>상징 분석:</strong> 돼지 꿈은 똥 꿈과 함께 재물과 행운을 상징하는 대표적인 길몽입니다. 특히 돼지가 집 안으로 들어오거나, 돼지 떼가 몰려오는 꿈은 큰 재물이 들어올 것을 강력하게 암시합니다.</p>
                        <p><strong>상황 분석:</strong> 꿈에 나타난 돼지가 건강하고 살이 쪘을수록 더 큰 행운을 의미합니다. 아기 돼지는 새로운 시작이나 작은 투자로부터 비롯될 미래의 큰 성공을 상징할 수 있습니다.</p>
                        <p><strong>심리적 해석:</strong> 심리적으로 돼지는 풍요로움과 다산, 만족감을 나타냅니다. 이 꿈은 현재 당신이 물질적으로나 정신적으로 풍요로움을 추구하고 있으며, 곧 그 결실을 맺게 될 것을 예고하는 긍정적인 신호입니다.</p>
                    `;
                } else if (dreamText.includes('돈') || dreamText.includes('지폐') || dreamText.includes('동전')) {
                     analysis = `
                        <p><strong>상징 분석:</strong> 돈은 꿈에서 재물, 가치, 능력, 권력, 에너지를 상징합니다. 돈의 상태나 종류에 따라 해석이 달라질 수 있습니다.</p>
                        <p><strong>상황 분석:</strong> 돈을 줍거나 월급을 받는 꿈은 실제 재물의 증가, 새로운 기회, 또는 자신의 능력에 대한 인정을 의미합니다. 반대로 돈을 잃어버리는 꿈은 에너지의 소모, 기회의 상실, 또는 자신감 하락을 나타낼 수 있습니다. 빳빳한 새 지폐는 새로운 시작을, 낡은 돈은 오래된 문제나 가치를 의미할 수 있습니다.</p>
                        <p><strong>심리적 해석:</strong> 이 꿈은 당신이 현재 자신의 가치나 능력을 어떻게 평가하고 있는지를 보여줍니다. 돈에 대한 당신의 태도는 삶의 만족도 및 자신감과 밀접하게 관련되어 있을 수 있습니다. </p>
                    `;
                } else {
                    analysis = `
                        <p><strong>기본 분석:</strong> 입력하신 꿈은 여러 가지 복합적인 상징을 담고 있습니다. 일반적으로 꿈은 현실의 걱정, 스트레스, 또는 미래에 대한 기대감을 반영하는 경우가 많습니다.</p>
                        <p><strong>상세 해석:</strong> 현재 제공된 기본 분석은 일반적인 내용입니다. 꿈에 등장한 주요 사물, 인물, 그리고 느꼈던 감정을 더 자세히 기억하여 프리미엄 플랜의 심층 분석을 이용하시면, 당신의 현재 심리 상태와 무의식의 메시지에 대한 더 정확하고 개인화된 해석을 받아보실 수 있습니다.</p>
                    `;
                }
                resultContent.innerHTML = analysis;

            }, 1500); // 딜레이를 1.5초로 약간 줄임
        });
    }
});
