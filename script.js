// Book Database (New Curriculum - O-Level and A-Level)
const books = [
    // TEXTBOOKS
    { id: 1, title: "New Curriculum Physics S.1-4", category: "textbook", level: "O-Level", price: "UGX 45,000", publisher: "MK Publishers" },
    { id: 2, title: "New Curriculum Chemistry S.1-4", category: "textbook", level: "O-Level", price: "UGX 48,000", publisher: "Eagle Publishers" },
    { id: 3, title: "New Curriculum Biology S.1-4", category: "textbook", level: "O-Level", price: "UGX 50,000", publisher: "Fountain Publishers" },
    { id: 4, title: "New Curriculum Mathematics S.1-4", category: "textbook", level: "O-Level", price: "UGX 42,000", publisher: "Pearson" },
    { id: 5, title: "Subsidiary Mathematics S.5-6", category: "textbook", level: "A-Level", price: "UGX 55,000", publisher: "MK Publishers" },
    { id: 6, title: "Pure Mathematics S.5-6", category: "textbook", level: "A-Level", price: "UGX 65,000", publisher: "Cambridge" },
    
    // PAMPHLETS
    { id: 7, title: "Physics Pamphlet S.4", category: "pamphlet", level: "O-Level", price: "UGX 15,000", publisher: "Quick Revision" },
    { id: 8, title: "Chemistry Pamphlet S.4", category: "pamphlet", level: "O-Level", price: "UGX 15,000", publisher: "Quick Revision" },
    { id: 9, title: "Biology Pamphlet S.6", category: "pamphlet", level: "A-Level", price: "UGX 18,000", publisher: "Eagle Publishers" },
    { id: 10, title: "Mathematics Pamphlet S.6", category: "pamphlet", level: "A-Level", price: "UGX 18,000", publisher: "Cornerstone" },
    
    // QUESTION BANKS
    { id: 11, title: "Physics Question Bank S.4", category: "question-bank", level: "O-Level", price: "UGX 25,000", publisher: "UNEB" },
    { id: 12, title: "Chemistry Question Bank S.4", category: "question-bank", level: "O-Level", price: "UGX 25,000", publisher: "UNEB" },
    { id: 13, title: "History Question Bank S.6", category: "question-bank", level: "A-Level", price: "UGX 30,000", publisher: "Cornerstone" },
    { id: 14, title: "Economics Question Bank S.6", category: "question-bank", level: "A-Level", price: "UGX 30,000", publisher: "MK Publishers" },
    
    // PRACTICAL BOOKS (New addition)
    { id: 15, title: "Practical Physics Lab Manual", category: "practical", level: "O-Level", price: "UGX 35,000", publisher: "Science Press" },
    { id: 16, title: "Practical Chemistry Experiments", category: "practical", level: "O-Level", price: "UGX 35,000", publisher: "Lab Manuals Uganda" },
    { id: 17, title: "Biology Practical Handbook S.4", category: "practical", level: "O-Level", price: "UGX 38,000", publisher: "BioEd" },
    { id: 18, title: "Advanced Physics Practicals S.6", category: "practical", level: "A-Level", price: "UGX 45,000", publisher: "Advanced Science Press" },
    { id: 19, title: "Chemistry Practical Guide A-Level", category: "practical", level: "A-Level", price: "UGX 45,000", publisher: "Eagle Publishers" },
    { id: 20, title: "Biology Investigative Practicals", category: "practical", level: "A-Level", price: "UGX 48,000", publisher: "BioEd International" },
    { id: 21, title: "Computer Studies Practical Book", category: "practical", level: "O-Level", price: "UGX 32,000", publisher: "TechEd Uganda" },
    { id: 22, title: "ICT Practical Exercises A-Level", category: "practical", level: "A-Level", price: "UGX 40,000", publisher: "Digital Learning" },
    { id: 23, title: "Agriculture Practical Manual", category: "practical", level: "O-Level", price: "UGX 30,000", publisher: "AgriBooks" },
    { id: 24, title: "Food & Nutrition Practical Book", category: "practical", level: "O-Level", price: "UGX 28,000", publisher: "Home Economics Press" },
];

// DOM Elements
const booksGrid = document.getElementById('booksGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const sliderDots = document.getElementById('sliderDots');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

let currentPage = 0;
let filteredBooks = [...books];
let itemsPerPage = 4;

// Render Books Grid with Animation
function renderBooks() {
    if (!booksGrid) return;
    
    const start = currentPage * itemsPerPage;
    const end = start + itemsPerPage;
    const visibleBooks = filteredBooks.slice(start, end);
    
    booksGrid.style.opacity = '0';
    setTimeout(() => {
        booksGrid.innerHTML = visibleBooks.map(book => `
            <div class="book-card" data-category="${book.category}">
                <div class="book-image">
                    <i class="fas ${getIconForCategory(book.category)}"></i>
                </div>
                <div class="book-info">
                    <h3 class="book-title">${book.title}</h3>
                    <div class="book-category">${getCategoryText(book.category)}</div>
                    <div class="book-level">${book.level} | ${book.publisher}</div>
                    <div class="book-price">${book.price}</div>
                    <a href="https://wa.me/0777631638?text=Hi, I'm interested in ${encodeURIComponent(book.title)}" class="buy-btn" target="_blank">
                        <i class="fab fa-whatsapp"></i> Order Now
                    </a>
                </div>
            </div>
        `).join('');
        booksGrid.style.opacity = '1';
        updateDots();
    }, 200);
}

// Get Icon Based on Category
function getIconForCategory(category) {
    switch(category) {
        case 'textbook': return 'fa-book';
        case 'pamphlet': return 'fa-file-alt';
        case 'question-bank': return 'fa-question-circle';
        case 'practical': return 'fa-flask';
        default: return 'fa-book-open';
    }
}

// Get Category Text
function getCategoryText(category) {
    switch(category) {
        case 'textbook': return '📚 Textbook';
        case 'pamphlet': return '📄 Pamphlet';
        case 'question-bank': return '❓ Question Bank';
        case 'practical': return '🧪 Practical Book';
        default: return '📖 Book';
    }
}

// Filter Books by Category
function filterBooks(category) {
    if (category === 'all') {
        filteredBooks = [...books];
   