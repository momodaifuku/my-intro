document.addEventListener('DOMContentLoaded', () => {
    // スクロール時のフェードイン・ポップアップアニメーション設定
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 要素が画面に入ったら 'visible' クラスを追加
                entry.target.classList.add('visible');
                // 一度アニメーションしたら監視を解除する場合（今回は解除しないことで何度でもアニメーションを楽しめる仕様）
                // observer.unobserve(entry.target);
                
                // ターミナルのタイピングアニメーションをトリガー
                if(entry.target.classList.contains('terminal-card')) {
                    playTerminalAnimation(entry.target);
                }
            } else {
                // スクロールアウトでリセット（再びホログラムポップアップエフェクトを見るため）
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => sectionObserver.observe(el));

    // ターミナル風タイピングアニメーションの制御
    function playTerminalAnimation(terminalCard) {
        const typings = terminalCard.querySelectorAll('.typing:not(.blinked)');
        
        typings.forEach((el, index) => {
            // すでにアニメーション済みならスキップ
            if(el.getAttribute('data-typed') === 'true') return;
            
            const text = el.innerText;
            el.innerText = '';
            el.setAttribute('data-typed', 'true');
            
            setTimeout(() => {
                let charIndex = 0;
                const interval = setInterval(() => {
                    el.innerText += text[charIndex];
                    charIndex++;
                    if(charIndex >= text.length) {
                        clearInterval(interval);
                    }
                }, 50); // タイピング速度
            }, index * 1000 + 500); // 段階的に表示
        });
    }
});
