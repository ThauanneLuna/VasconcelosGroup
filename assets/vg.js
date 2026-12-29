// ─────────────────────────────────────────────
// VASCONCELOS GROUP — vg.js
// SPA, Tema, Carrossel, Quiz, Crachá, Animações
// ─────────────────────────────────────────────

(function() {
    'use strict';

    // ─── DOM REFS ───────────────────────────
    const html = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const hamburger = document.getElementById('hamburger');
    const navOverlay = document.getElementById('navOverlay');
    const navMobile = document.getElementById('navMobile');
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('[data-page]');
    const fadeEls = document.querySelectorAll('.fade-in');

    // ─── TEMA ───────────────────────────────
    const saved = localStorage.getItem('vg-theme');
    if (saved === 'light' || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)) {
        html.classList.add('light');
    }
    toggle.addEventListener('click', () => {
        html.classList.toggle('light');
        localStorage.setItem('vg-theme', html.classList.contains('light') ? 'light' : 'dark');
    });

    // ─── SPA NAVEGAÇÃO ──────────────────────
    function navigate(pageId) {
        pages.forEach(p => p.classList.remove('active'));
        const target = document.getElementById('page-' + pageId);
        if (target) target.classList.add('active');
        closeMobile();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navLinks.forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const page = el.dataset.page;
            if (page) navigate(page);
        });
    });

    // ─── MOBILE MENU ─────────────────────────
    function openMobile() {
        navMobile.classList.add('open');
        navOverlay.classList.add('open');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMobile() {
        navMobile.classList.remove('open');
        navOverlay.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (navMobile.classList.contains('open')) {
            closeMobile();
        } else {
            openMobile();
        }
    });

    navOverlay.addEventListener('click', closeMobile);

    document.querySelectorAll('.nav-mobile a').forEach(a => {
        a.addEventListener('click', () => {
            const page = a.dataset.page;
            if (page) navigate(page);
        });
    });

    // ─── FADE IN OBSERVER ────────────────────
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: .12 });
    fadeEls.forEach(el => obs.observe(el));

    // ─── ANIMAÇÃO DE CONTADORES ──────────────
    function animateCounters() {
        const counters = document.querySelectorAll('.num-n[data-count]');
        counters.forEach(el => {
            const target = parseInt(el.dataset.count);
            const suffix = el.innerHTML.includes('sup') ? el.querySelector('sup')?.outerHTML || '' : '';
            let current = 0;
            const step = Math.ceil(target / 40);
            const interval = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(interval);
                }
                el.innerHTML = current + suffix;
            }, 30);
        });
    }

    const numSection = document.querySelector('.numbers-section');
    if (numSection) {
        const numObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    animateCounters();
                    numObs.unobserve(e.target);
                }
            });
        }, { threshold: .3 });
        numObs.observe(numSection);
    }

    // ─── CARROSSEL COM IMAGENS (SEM PASTA) ──
    const carrosselData = [
        {
            name: 'Henrique Vasconcelos',
            role: 'Presidente do Conselho',
            dept: 'Diretoria',
            initials: 'HV',
            img: 'henrique.png'
        },
        {
            name: 'Noah Vasconcelos',
            role: 'CEO de Vancouver',
            dept: 'Diretoria',
            initials: 'NV',
            img: 'noah.png'
        },
        {
            name: 'Sofia Mendes',
            role: 'Coordenadora de Projetos',
            dept: 'Projetos',
            initials: 'SM',
            img: 'sofia.png'
        },
        {
            name: 'Marcus Oliveira',
            role: 'Gerente de Logística',
            dept: 'Logística',
            initials: 'MO',
            img: 'marcus.png'
        },
        {
            name: 'Priya Sharma',
            role: 'Analista de Marketing',
            dept: 'Marketing',
            initials: 'PS',
            img: 'priya.png'
        },
        {
            name: 'Felix Moreira',
            role: 'Designer UI/UX',
            dept: 'Design',
            initials: 'FM',
            img: 'felix.png'
        },
        {
            name: 'Sara Costa',
            role: 'Analista de Branding',
            dept: 'Branding',
            initials: 'SC',
            img: 'sara.png'
        },
        {
            name: 'Luna Carvalho',
            role: 'Fotógrafa parceira',
            dept: 'Parceiros',
            initials: 'LC',
            img: 'luna.png'
        },
    ];

    const track = document.getElementById('carrosselTrack');
    let carrosselIndex = 0;
    let cardsPerView = 3;

    function renderCarrossel() {
        if (!track) return;
        const start = carrosselIndex;
        const end = start + cardsPerView;
        const visible = carrosselData.slice(start, end);
        track.innerHTML = visible.map(p => `
            <div class="carrossel-card">
                <div class="avatar" style="background: none; padding: 0; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                    <img src="assets/${p.img}" alt="${p.name}" style="width:100px;height:100px;border-radius:50%;object-fit:cover;object-position:center;border:2px solid var(--gold);" 
                         onerror="const e=this.parentElement;this.style.display='none';e.style.background='linear-gradient(135deg,var(--gold-d),var(--gold))';e.textContent='${p.initials}';e.style.color='var(--ink)';e.style.display='flex';e.style.alignItems='center';e.style.justifyContent='center';e.style.fontSize='36px';e.style.fontFamily='Cormorant Garamond, serif';e.style.fontWeight='600';">
                </div>
                <h4>${p.name}</h4>
                <div class="role">${p.role}</div>
                <div class="dept">${p.dept}</div>
            </div>
        `).join('');
    }

    function updateCardsPerView() {
        if (window.innerWidth < 600) cardsPerView = 1;
        else if (window.innerWidth < 900) cardsPerView = 2;
        else cardsPerView = 3;
        if (carrosselIndex + cardsPerView > carrosselData.length) {
            carrosselIndex = Math.max(0, carrosselData.length - cardsPerView);
        }
        renderCarrossel();
    }

    if (track) {
        updateCardsPerView();
        window.addEventListener('resize', updateCardsPerView);

        document.getElementById('carrosselPrev')?.addEventListener('click', () => {
            carrosselIndex = Math.max(0, carrosselIndex - 1);
            if (carrosselIndex + cardsPerView > carrosselData.length) {
                carrosselIndex = Math.max(0, carrosselData.length - cardsPerView);
            }
            renderCarrossel();
        });

        document.getElementById('carrosselNext')?.addEventListener('click', () => {
            carrosselIndex = Math.min(carrosselData.length - cardsPerView, carrosselIndex + 1);
            renderCarrossel();
        });
    }

    // ─── FUNCIONÁRIOS (SEM PASTA) ──────────
    const funcionarios = [{"name": "Henrique Vasconcelos", "role": "Presidente do Conselho", "dept": "Diretoria", "unit": "Holding global", "bio": "Fundador da Vasconcelos Group. Orientação estratégica e governança global.", "v": "L", "tag": "Liderança", "img": "henrique.png"}, {"name": "Noah Vasconcelos", "role": "CEO da subsidiária de Vancouver", "dept": "Diretoria", "unit": "Vancouver", "bio": "Filho de Henrique. Atuou em Londres como Gerente de Estratégia e Investimentos antes de liderar Vancouver.", "v": "L", "tag": "Liderança", "img": "noah.png"}, {"name": "Sofia Mendes", "role": "Coordenadora de Projetos", "dept": "Projetos", "unit": "Vancouver", "bio": "", "v": "C", "tag": "Equipe interna", "img": "sofia.png"}, {"name": "Marcus Oliveira", "role": "Gerente de Logística", "dept": "Logística", "unit": "Vancouver", "bio": "", "v": "C", "tag": "Equipe interna", "img": "marcus.png"}, {"name": "Priya Sharma", "role": "Analista de Marketing", "dept": "Marketing", "unit": "Vancouver", "bio": "", "v": "C", "tag": "Equipe interna", "img": "priya.png"}, {"name": "Felix Moreira", "role": "Designer UI/UX", "dept": "Design", "unit": "Vancouver", "bio": "", "v": "C", "tag": "Equipe interna", "img": "felix.png"}, {"name": "Sara Costa", "role": "Analista de Branding", "dept": "Branding", "unit": "Vancouver", "bio": "", "v": "C", "tag": "Equipe interna", "img": "sara.png"}, {"name": "Luna Carvalho", "role": "Fotógrafa parceira", "dept": "Parceiros", "unit": "Vancouver", "bio": "Profissional independente, com horários e disponibilidade próprios. Não integra o quadro de funcionários.", "v": "P", "tag": "Parceira externa", "img": "luna.png"}];

    const grid = document.getElementById('funcionariosGrid');
    const searchInput = document.getElementById('funcSearch');
    const filterSelect = document.getElementById('funcFilter');

    function renderFuncionarios(search = '', filter = 'todos') {
        if (!grid) return;
        const filtered = funcionarios.filter(f => {
            const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
                f.role.toLowerCase().includes(search.toLowerCase()) ||
                f.dept.toLowerCase().includes(search.toLowerCase());
            const matchFilter = filter === 'todos' || f.dept === filter;
            return matchSearch && matchFilter;
        });
        let last = '';
        grid.innerHTML = filtered.map(f => (f.v !== last ? '<h3 class="org-title" style="grid-column:1/-1">' + {L:'Liderança',C:'Equipe interna',P:'Parceiros externos'}[last = f.v] + '</h3>' : '') + `
            <div class="func-card">
                <div class="avatar" style="background: none; padding: 0; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                    <img src="assets/${f.img}" alt="${f.name}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;object-position:center;border:2px solid var(--gold);" 
                         onerror="const e=this.parentElement;this.style.display='none';e.style.background='linear-gradient(135deg,var(--gold-d),var(--gold))';e.textContent='${f.name.split(' ').map(n => n[0]).join('').slice(0, 2)}';e.style.color='var(--ink)';e.style.display='flex';e.style.alignItems='center';e.style.justifyContent='center';e.style.fontSize='28px';e.style.fontFamily='Cormorant Garamond, serif';e.style.fontWeight='600';">
                </div>
                <h4>${f.name}</h4>
                <div class="role">${f.role}</div>
                <div class="dept">${f.dept}</div>
                <div class="bio">${f.bio}</div>
                <span class="tag">${f.tag}</span>
            </div>
        `).join('') || '<p style="color:var(--fg3);text-align:center;padding:40px 0">Nenhum colaborador encontrado.</p>';
    }

    if (grid) {
        renderFuncionarios();
        searchInput?.addEventListener('input', () => {
            renderFuncionarios(searchInput.value, filterSelect?.value || 'todos');
        });
        filterSelect?.addEventListener('change', () => {
            renderFuncionarios(searchInput?.value || '', filterSelect.value);
        });
    }

    // ─── QUIZ ────────────────────────────────
    const qResults = {ti:{cat:'<em>Tecnologia</em>',sub:'Vertical TI — Vasconcelos Group',desc:'Suas respostas se aproximam desta área. Sistemas, dados e soluções digitais. É uma sugestão de exploração, não uma avaliação.',role:'Desenvolvimento · Suporte · Segurança',dept:'Tecnologia'},ops:{cat:'<em>Operações</em>',sub:'Vertical OPS — Vasconcelos Group',desc:'Suas respostas se aproximam desta área. Execução, processos e logística. É uma sugestão de exploração, não uma avaliação.',role:'Logística · Processos · Projetos',dept:'Operações'},mkt:{cat:'<em>Marketing</em>',sub:'Vertical MKT — Vasconcelos Group',desc:'Suas respostas se aproximam desta área. Público, campanhas e comunicação. É uma sugestão de exploração, não uma avaliação.',role:'Campanhas · Conteúdo · Pesquisa de público',dept:'Marketing'},fin:{cat:'<em>Financeiro</em>',sub:'Vertical FIN — Vasconcelos Group',desc:'Suas respostas se aproximam desta área. Análise, investimentos e controle. É uma sugestão de exploração, não uma avaliação.',role:'Análise financeira · Investimentos · Controladoria',dept:'Financeiro'},rd:{cat:'<em>Pesquisa e Desenvolvimento</em>',sub:'Vertical RD — Vasconcelos Group',desc:'Suas respostas se aproximam desta área. Exploração, protótipos e novas ideias. É uma sugestão de exploração, não uma avaliação.',role:'Pesquisa · Prototipagem · Inovação',dept:'Pesquisa e Desenvolvimento'},br:{cat:'<em>Branding</em>',sub:'Vertical BR — Vasconcelos Group',desc:'Suas respostas se aproximam desta área. Identidade, narrativa e percepção de marca. É uma sugestão de exploração, não uma avaliação.',role:'Identidade visual · Narrativa · Posicionamento',dept:'Branding'},};

    const qBlocks = document.querySelectorAll('.q-block');
    const qTotal = qBlocks.length; // total de perguntas, calculado dinamicamente
    const qScores = { ti:0, ops:0, mkt:0, fin:0, rd:0, br:0 };
    const qAnswers = new Array(qTotal).fill(null);
    let qCurrent = 0;

    const startBtn = document.getElementById('quiz-start-btn');
    const quizStart = document.getElementById('quiz-start');
    const quizBody = document.getElementById('quiz-body');
    const qCount = document.getElementById('q-count');
    const qFill = document.getElementById('q-fill');
    const qResult = document.getElementById('q-result');
    const resCategory = document.getElementById('res-category');
    const resSubtitle = document.getElementById('res-subtitle');
    const resDesc = document.getElementById('res-desc');
    const resRole = document.getElementById('res-role');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            quizStart.style.display = 'none';
            quizBody.style.display = 'block';
        });
    }

    document.querySelectorAll('.q-opt').forEach(opt => {
        opt.addEventListener('click', function() {
            const block = this.closest('.q-block');
            const q = parseInt(block.dataset.q);
            block.querySelectorAll('.q-opt').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            qAnswers[q] = this.dataset.s;
            const btn = block.querySelector('.q-btn');
            btn.classList.add('on');
        });
    });

    document.querySelectorAll('.q-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.classList.contains('on')) return;
            const q = parseInt(this.dataset.q);
            if (q < qTotal - 1) {
                document.querySelector(`.q-block[data-q="${q}"]`).classList.remove('active');
                document.querySelector(`.q-block[data-q="${q + 1}"]`).classList.add('active');
                qCurrent = q + 1;
                qCount.textContent = (q + 2) + ' / ' + qTotal;
                qFill.style.width = ((q + 2) / qTotal * 100) + '%';
            } else {
                showQResult();
            }
        });
    });

    function showQResult() {
        qAnswers.forEach(a => { if (a) qScores[a]++; });
        let max = 0;
        for (const k in qScores) {
            if (qScores[k] > max) max = qScores[k];
        }
        // Em caso de empate, escolhe aleatoriamente entre os perfis empatados
        // em vez de sempre favorecer o primeiro da lista.
        const tied = Object.keys(qScores).filter(k => qScores[k] === max);
        const winner = qAnswers.find(a => tied.includes(a));
        const r = qResults[winner];
        document.querySelector(`.q-block[data-q="${qTotal - 1}"]`).classList.remove('active');
        document.querySelector('.q-progress').style.display = 'none';
        qResult.classList.add('show');
        resCategory.innerHTML = r.cat;
        resSubtitle.textContent = r.sub;
        resDesc.textContent = r.desc;
        resRole.textContent = r.role;

        const sel = document.getElementById('b-dept-sel');
        if (sel) {
            for (let o of sel.options) {
                if (o.value === r.dept) { o.selected = true; break; }
            }
        }
        const cargoInp = document.getElementById('b-cargo-inp');
        if (cargoInp) cargoInp.value = '';
    }

    document.getElementById('quiz-retry')?.addEventListener('click', () => {
        Object.keys(qScores).forEach(k => qScores[k] = 0);
        qAnswers.fill(null);
        qResult.classList.remove('show');
        document.querySelector('.q-progress').style.display = 'block';
        document.querySelectorAll('.q-opt').forEach(o => o.classList.remove('selected'));
        document.querySelectorAll('.q-btn').forEach(b => b.classList.remove('on'));
        document.querySelectorAll('.q-block').forEach((b, i) => b.classList.toggle('active', i === 0));
        qCount.textContent = '1 / ' + qTotal;
        qFill.style.width = (100 / qTotal) + '%';
        qCurrent = 0;
    });

    // ─── CRACHÁ ──────────────────────────────
    let badgeColor = { bg: '#0F0E17', acc: '#C8A96E' };
    let photoUrl = null;
    const matGerada = 'VG-' + Math.floor(Math.random() * 9000 + 1000);
    const idGerado = 'VG-2026-' + Math.floor(Math.random() * 90000 + 10000);
    const hoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const validade = new Date();
    validade.setFullYear(validade.getFullYear() + 1);
    const validStr = validade.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

    const idNumEl = document.getElementById('b-idnum-el');
    const matEl = document.getElementById('b-mat-el');
    const emissaoEl = document.getElementById('b-emissao-el');
    const valEl = document.getElementById('b-validade-el');
    if (idNumEl) idNumEl.textContent = idGerado;
    if (matEl) matEl.textContent = matGerada;
    if (emissaoEl) emissaoEl.textContent = hoje;
    if (valEl) valEl.textContent = validStr;

    document.querySelectorAll('.c-opt').forEach(opt => {
        opt.addEventListener('click', function() {
            document.querySelectorAll('.c-opt').forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            badgeColor.bg = this.dataset.bg;
            badgeColor.acc = this.dataset.acc;
        });
    });

    function cropToSquareDataURL(dataUrl, size, callback) {
        const img = new Image();
        img.onload = () => {
            const side = Math.min(img.width, img.height);
            const sx = (img.width - side) / 2;
            const sy = (img.height - side) / 2;
            const canvas = document.createElement('canvas');
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
            callback(canvas.toDataURL('image/png'));
        };
        img.src = dataUrl;
    }

    const fotoFile = document.getElementById('foto-file');
    const fotoImgPrev = document.getElementById('foto-img-prev');
    const fotoIcon = document.getElementById('foto-icon');
    if (fotoFile) {
        fotoFile.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                // Recorta para um quadrado perfeito: evita que o html2canvas
                // (que não respeita object-fit corretamente) estique a foto.
                cropToSquareDataURL(ev.target.result, 400, squareUrl => {
                    photoUrl = squareUrl;
                    fotoImgPrev.src = photoUrl;
                    fotoImgPrev.style.display = 'block';
                    fotoIcon.style.display = 'none';
                });
            };
            reader.readAsDataURL(file);
        });
    }

    function getIniciais(n) {
        const p = n.trim().split(' ').filter(Boolean);
        if (!p.length) return '?';
        if (p.length === 1) return p[0][0].toUpperCase();
        return (p[0][0] + p[p.length - 1][0]).toUpperCase();
    }

    document.getElementById('btn-gen-badge')?.addEventListener('click', () => {
        const nome = document.getElementById('b-nome').value.trim() || 'Visitante Institucional';
        const found = funcionarios.find(f => f.name.toLowerCase() === nome.toLowerCase());
        const cargo = (found && found.role) || document.getElementById('b-cargo-inp').value.trim() || 'Cargo não informado';
        const dept = found ? (found.v === 'P' ? 'Fotografia' : found.dept) : (document.getElementById('b-dept-sel').value || 'Área não informada');
        const $ = id => document.getElementById(id);
        const known = funcionarios.find(f => f.name.toLowerCase() === nome.toLowerCase());
        if (known) {
            $('b-vinc').selectedIndex = {C:0,L:1,P:2}[known.v];
            $('b-unit').value = known.unit;
            $('b-dept-sel').value = known.v === 'P' ? 'Fotografia' : known.dept;
            $('b-cargo-inp').value = known.role;
        }
        const tipo = $('b-vinc').selectedIndex;
        const mat = matGerada.replace('VG-', ['VG-C-','VG-D-','VG-P-'][tipo]);
        $('b-unit-el').textContent = $('b-unit').value;
        $('b-status-txt').textContent = ['Colaborador interno','Diretoria e liderança','Parceiro externo · sem vínculo empregatício'][tipo];
        document.querySelector('.b-footer-text').textContent = tipo === 2 ? 'PARCEIRO EXTERNO' : 'VASCONCELOS GROUP';

        const nameEl = document.getElementById('b-name-el');
        const cargoEl = document.getElementById('b-cargo-el');
        const deptEl = document.getElementById('b-dept-el');
        const matEl2 = document.getElementById('b-mat-el');
        const initialsEl = document.getElementById('b-initials-el');
        const photoEl = document.getElementById('b-photo-el');
        const accentEl = document.getElementById('b-accent-el');
        const footerEl = document.getElementById('b-footer-el');
        const logoSq = document.getElementById('b-logo-sq-el');
        const avatarEl = document.getElementById('b-av');

        if (nameEl) nameEl.textContent = nome;
        if (cargoEl) {
            cargoEl.textContent = cargo.toUpperCase();
            cargoEl.style.color = badgeColor.acc;
        }
        if (deptEl) deptEl.textContent = dept;
        if (matEl2) matEl2.textContent = mat;
        if (initialsEl) initialsEl.textContent = getIniciais(nome);

        if (photoEl && initialsEl) {
            if (photoUrl) {
                photoEl.style.backgroundImage = `url("${photoUrl}")`;
                photoEl.style.display = 'block';
                initialsEl.style.display = 'none';
            } else {
                photoEl.style.backgroundImage = 'none';
                photoEl.style.display = 'none';
                initialsEl.style.display = 'block';
            }
        }

        if (accentEl) accentEl.style.background = badgeColor.acc;
        if (footerEl) footerEl.style.background = badgeColor.bg;
        if (logoSq) {
            logoSq.style.background = badgeColor.acc;
            logoSq.style.color = badgeColor.bg;
        }
        if (avatarEl) {
            avatarEl.style.background = `linear-gradient(135deg,${badgeColor.bg},${badgeColor.acc})`;
        }
    });

    // ─── DOWNLOAD PDF ─────────────────────────
    document.getElementById('btn-dl-badge')?.addEventListener('click', function() {
        const badge = document.getElementById('the-badge');
        if (!badge) return;
        
        const originalText = this.textContent;
        this.textContent = '⏳ Gerando PDF...';
        this.disabled = true;
        
        html2canvas(badge, { 
            scale: 3, 
            useCORS: true, 
            backgroundColor: '#ffffff', 
            logging: false,
            width: badge.scrollWidth,
            height: badge.scrollHeight,
            windowWidth: badge.scrollWidth,
            windowHeight: badge.scrollHeight
        })
        .then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf;

            // Folha A4 em milímetros (retrato)
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            const pageW = pdf.internal.pageSize.getWidth();
            const pageH = pdf.internal.pageSize.getHeight();

            // Mantém a proporção real do crachá ao encaixar na folha A4
            const aspect = canvas.width / canvas.height;
            let imgW = 100; // largura alvo em mm
            let imgH = imgW / aspect;
            const maxH = pageH - 40; // margem de segurança
            if (imgH > maxH) {
                imgH = maxH;
                imgW = imgH * aspect;
            }
            const x = (pageW - imgW) / 2;
            const y = (pageH - imgH) / 2;

            pdf.addImage(imgData, 'PNG', x, y, imgW, imgH);
            pdf.save('cracha_VG_' + (document.getElementById('b-name-el')?.textContent || 'colaborador').replace(/\s+/g, '_') + '.pdf');
            
            this.textContent = '✅ PDF salvo!';
            this.disabled = false;
            setTimeout(() => {
                this.textContent = '⬇ Salvar como PDF';
            }, 3000);
        })
        .catch(err => {
            console.error('Erro ao gerar PDF:', err);
            this.textContent = '❌ Erro! Tente novamente';
            this.disabled = false;
            setTimeout(() => {
                this.textContent = '⬇ Salvar como PDF';
            }, 3000);
        });
    });

    document.getElementById('btn-share-badge')?.addEventListener('click', function() {
        navigator.clipboard.writeText(window.location.href + '#cracha').then(() => {
            this.textContent = '✓ Link copiado!';
            setTimeout(() => { this.textContent = 'Compartilhar crachá'; }, 2500);
        }).catch(() => {
            const dummy = document.createElement('input');
            dummy.value = window.location.href + '#cracha';
            document.body.appendChild(dummy);
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);
            this.textContent = '✓ Link copiado!';
            setTimeout(() => { this.textContent = 'Compartilhar crachá'; }, 2500);
        });
    });

    document.getElementById('res-cta-link')?.addEventListener('click', (e) => {
        e.preventDefault();
        navigate('cracha');
    });

    if (!document.querySelector('.page.active')) {
        document.getElementById('page-home')?.classList.add('active');
    }

    document.querySelectorAll('a[data-page]').forEach(a => a.href = '#' + a.dataset.page);
    document.querySelectorAll('.q-opt,.c-opt').forEach(el => { el.tabIndex = 0; el.setAttribute('role', 'button');
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } }); });
    if (document.getElementById('page-' + location.hash.slice(1))) navigate(location.hash.slice(1));
    console.log('🏛️ Vasconcelos Group — SPA carregada com sucesso!');
})();
