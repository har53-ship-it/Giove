document.addEventListener('DOMContentLoaded', () => {

    // 1. Observation Carousel Logic
    const collectionData = [
        {
            no: "Observation No. I", name: "Jupiter",
            story: "1610年1月7日、ガリレオが最初に捉えた巨大なガス惑星。無限の深宇宙に君臨するその絶対的な存在感を、重厚で洗練されたウッディ・スパイシーの調香で表現。",
            image: "./dd.JPEG",
            notes: { top: "Black Pepper, Saffron", middle: "Frankincense, Myrrh, Leather", last: "Amber, Vetiver, Cedarwood" }
        },
        {
            no: "Observation No. II", name: "Io",
            story: "激しく沸き立つ火山を宿した第一衛星。溢れ出るマグマのパッションと、冷徹な宇宙の静寂が共存するエモーショナルな香り。",
            image: "./hh.JPEG",
            notes: { top: "Bergamot, Ginger, Black Pepper", middle: "Patchouli, Tobacco Leaf, Rose", last: "Sandalwood, Musk, Labdanum" }
        },
        {
            no: "Observation No. III", name: "Europa",
            story: "厚い氷の下に未知の海を隠した第二衛星。冷涼なミントとジュニパーベリーが、深海が湛える圧倒的な生命の予感と調和するクリアな調香。",
            image: "./ff.JPEG",
            notes: { top: "Mint, Juniper Berry, Aldehydes", middle: "Sea Salt, Iris, Jasmine", last: "White Musk, Ambergris, Moss" }
        },
        {
            no: "Observation No. IV", name: "Ganymede",
            story: "太陽系最大の、独自の磁場をまとう第三衛星。神秘的なサフランと乾いたオゾンが知的な高揚感をもたらす、極めて現代的な調香。",
            image: "./oo.JPEG",
            notes: { top: "Saffron, Mandarin, Mineral", middle: "Osmanthus, Violet, Suede", last: "Akigalawood, Immortelle, Moss" }
        },
        {
            no: "Observation No. V", name: "Callisto",
            story: "古のクレーターを刻む第四衛星。長い年月が積み上げた沈黙と、神秘的な深淵を感じさせる、ウッディ・オリエンタルの調香。",
            image: "./ch.png",
            notes: { top: "Bergamot, Cardamom", middle: "Cedar, Patchouli, Dry Wood", last: "Vanilla, Benzoin, Labdanum" }
        }
    ];

    let currentIndex = 0;
    let isTransitioning = false;

    const imgWrapper = document.querySelector('.obs-image-wrapper');
    const productImg = imgWrapper.querySelector('img');
    const metaEl = document.querySelector('.obs-meta');
    const nameEl = document.querySelector('.obs-name');
    const storyEl = document.querySelector('.obs-story');
    const noteTopEl = document.querySelector('.note-item:nth-child(1) p');
    const noteMiddleEl = document.querySelector('.note-item:nth-child(2) p');
    const noteLastEl = document.querySelector('.note-item:nth-child(3) p');
    const selectorItems = document.querySelectorAll('.selector-item');

    function updateObservation(index) {
        if (isTransitioning) return;
        isTransitioning = true;
        
        imgWrapper.style.opacity = 0;
        
        setTimeout(() => {
            const data = collectionData[index];
            if(productImg) productImg.src = data.image;
            metaEl.textContent = data.no;
            nameEl.textContent = data.name;
            storyEl.textContent = data.story;
            noteTopEl.textContent = data.notes.top;
            noteMiddleEl.textContent = data.notes.middle;
            noteLastEl.textContent = data.notes.last;

            selectorItems.forEach((item, i) => item.classList.toggle('active', i === index));
            imgWrapper.style.opacity = 1;
            
            currentIndex = index;
            setTimeout(() => { isTransitioning = false; }, 600);
        }, 400);
    }

    document.querySelector('.nav-arrow.prev').addEventListener('click', () => {
        updateObservation(currentIndex === 0 ? collectionData.length - 1 : currentIndex - 1);
    });

    document.querySelector('.nav-arrow.next').addEventListener('click', () => {
        updateObservation(currentIndex === collectionData.length - 1 ? 0 : currentIndex + 1);
    });

    selectorItems.forEach((item, index) => {
        item.addEventListener('click', () => { if (index !== currentIndex) updateObservation(index); });
    });


    // 2. Secret Lab Logic (シンプルにクリックで開く)
    const secretTrigger = document.getElementById('secret-trigger');
    const secretModal = document.getElementById('secret-modal');
    
    secretTrigger.addEventListener('click', () => {
        secretModal.classList.add('is-active');
        secretModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    });

    function closeModal() {
        secretModal.classList.remove('is-active');
        secretModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelector('.modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-backdrop').addEventListener('click', closeModal);

    // Coupon Code Copy
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText("GALILEO1610").then(() => {
                copyBtn.textContent = "COPIED!";
                copyBtn.style.background = "#FFF";
                copyBtn.style.color = "#0F1218";
                setTimeout(() => {
                    copyBtn.textContent = "COPY CODE";
                    copyBtn.style.background = "";
                    copyBtn.style.color = "";
                }, 2000);
            });
        });
    }

    // 3. Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const handleScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach(reveal => {
            if (reveal.getBoundingClientRect().top < windowHeight - 80) { 
                reveal.classList.add('active'); 
            }
        });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
});