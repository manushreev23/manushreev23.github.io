// Project Data
const projectsData = {
    1: {
    title: "AI POWERED MULTI-MODAL RAG SYSTEM",
    description: "Developed an AI-powered Multi-Modal RAG platform for semantic question answering from PDFs, documents, audio files, and YouTube videos using LangChain, FAISS, embeddings, and LLMs, with features like AI chat, transcript understanding, and PDF-to-PPT generation.",
    technologies: ["Python", "Streamlit", "LangChain", "Pinecone"],
    features: [
        "RAG-based document understanding",
        "Features like AI chat, transcript understanding, and PDF-to-PPT generation.",
        "Real-time question answering and summarization",
        "Efficient document indexing and semantic retrieval",
        "Interactive user interface using Streamlit",
        "Supports  PDFs, documents, audio files, and YouTube videos link inputs"
    ]
    
},
    2: {
        title: 'Biometric-Enabled Secure Transaction System',
        description: 'Built a comprehensive secure transaction system utilizing facial recognition and encrypted authentication. Developed both Bank-side and Vendor-side applications enabling secure, cardless emergency transactions with real-time face verification.',
        technologies: ['Python', 'Encryption', 'FastAPI', 'Next.js','PostgreSQL'],
        features: [
            'Facial recognition authentication',
            'Real-time face verification',
            'Cardless emergency transactions',
            'Dual interface (Bank & Vendor)'
        ],
        //challenges: 'Ensuring security while maintaining transaction speed',
       // solutions: ['Implemented multi-layer encryption with liveness detection']
    },
    3: {
        title: 'Healthcare Premium Prediction',
        description: 'Built a predictive ML model to estimate insurance premiums using demographic and medical factors. Achieved 95% accuracy through comprehensive data preprocessing, feature engineering, and regression model optimization.',
        technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        features: [
            '95% prediction accuracy',
            'Data preprocessing pipeline',
            'Feature engineering',
            'Performance optimization with R², RMSE, MAE'
        ],
        //challenges: 'Handling missing data and feature selection',
       // solutions: ['Applied advanced imputation techniques and correlation analysis']
    },
    4: {
        title: 'AI Medical Report Analyzer',
        description: 'Developed an AI-powered tool to analyze and summarize medical reports, improving readability by 80%. Enabled multilingual support (English, Hindi, Kannada) and simplified medical jargon for improved patient understanding and accessibility.',
        technologies: ['Streamlit', 'Python', 'EasyOCR', 'Google Translate API', 'PIL'],
        features: [
            '80% improved readability',
            'Multilingual support (EN/HI/KN)',
            'OCR text extraction',
            'Medical jargon simplification'
        ],
        //challenges: 'Accuracy of OCR and medical terminology recognition',
       // solutions: ['Fine-tuned OCR models and created medical dictionary']
    },
    5: {
        title: 'Movie Recommender System',
        description: 'A content-based movie recommender system trained on a dataset containing 5000 movies. This end-to-end machine learning project includes a GUI web application that recommends movies using cosine similarity.',
        technologies: ['Python', 'NumPy', 'Pandas', 'Sk-Learn', 'NLTK', 'Streamlit'],
        features: [
            '5000+ movie database',
            'Cosine similarity algorithm',
            'Interactive web interface',
            'Content-based filtering',
            'Real-time recommendations'
        ],
        //challenges: 'Scalability and recommendation quality',
        //solutions: ['Implemented TF-IDF vectorization and content-based filtering']
    }
};

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});



// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = menuToggle.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to sections
document.querySelectorAll('.skill-category, .project-card, .experience-card, .stat-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Modal functions
function openModal(projectId) {
    const project = projectsData[projectId];
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    
    if (!project) return;
    
    modalBody.innerHTML = `
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        
        <div class="modal-section">
            <h4><i class="fas fa-tools"></i> Technologies</h4>
            <div class="modal-tech">
                ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
            </div>
        </div>
        
        <div class="modal-section">
            <h4><i class="fas fa-star"></i> Key Features</h4>
            <ul>
                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
        
       ${project.challenges ? `
<div class="modal-section">
    <h4><i class="fas fa-exclamation-triangle"></i> Challenges</h4>
    <p>${project.challenges}</p>
</div>
` : ''}

${project.solutions && project.solutions.length ? `
<div class="modal-section">
    <h4><i class="fas fa-lightbulb"></i> Solutions</h4>
    <ul>
        ${project.solutions.map(feature => `<li>${feature}</li>`).join('')}
    </ul>
</div>
` : ''}
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal when clicking outside
document.getElementById('projectModal').addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Contact form handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Here you would typically send the data to a server
    // For demonstration, we'll show an alert
    alert(`Thank you, ${name}! Your message has been sent. I'll get back to you at ${email} soon.`);
    
    // Reset form
    this.reset();
});

// Skill items hover effect
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add parallax effect to hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add loading animation to page
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Smooth reveal on scroll for sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease';
    sectionObserver.observe(section);
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
