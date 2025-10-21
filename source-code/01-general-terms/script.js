// DOM Manipulation Examples
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM Loaded - General Terms Examples');
    
    // Initialize all event listeners
    initializeDOMExamples();
    initializeEventExamples();
    initializeAsyncExamples();
    initializeStorageExamples();
});

// ==========================================
// DOM MANIPULATION EXAMPLES
// ==========================================

function initializeDOMExamples() {
    const changeTextBtn = document.getElementById('changeText');
    const addElementBtn = document.getElementById('addElement');
    const changeStyleBtn = document.getElementById('changeStyle');
    const removeElementBtn = document.getElementById('removeElement');
    const output = document.getElementById('output');
    
    // เปลี่ยนข้อความ (Text Content)
    changeTextBtn.addEventListener('click', function() {
        const demoText = document.getElementById('demo-text');
        const messages = [
            '✨ ข้อความถูกเปลี่ยนแล้ว!',
            '🎉 DOM Manipulation สำเร็จ!',
            '🌟 JavaScript ทำงานได้!',
            '🔥 เปลี่ยนข้อความอีกครั้ง!'
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        demoText.textContent = randomMessage;
        demoText.className = 'fade-in';
        
        console.log('Text changed to:', randomMessage);
    });
    
    // เพิ่ม Element ใหม่ (createElement)
    addElementBtn.addEventListener('click', function() {
        const newElement = document.createElement('div');
        newElement.innerHTML = `
            <p style="background: #e6fffa; padding: 10px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #38b2ac;">
                📄 Element ใหม่ - สร้างเมื่อ ${new Date().toLocaleTimeString('th-TH')}
                <button onclick="this.parentElement.parentElement.remove()" style="margin-left: 10px; background: #e53e3e;">ลบ</button>
            </p>
        `;
        newElement.className = 'fade-in';
        
        output.appendChild(newElement);
        console.log('New element added at:', new Date().toLocaleTimeString());
    });
    
    // เปลี่ยนสไตล์ (Style Manipulation)
    changeStyleBtn.addEventListener('click', function() {
        const demoText = document.getElementById('demo-text');
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a55eea'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        demoText.style.backgroundColor = randomColor;
        demoText.style.color = 'white';
        demoText.style.padding = '15px';
        demoText.style.borderRadius = '10px';
        demoText.style.transition = 'all 0.3s ease';
        demoText.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            demoText.style.transform = 'scale(1)';
        }, 300);
        
        console.log('Style changed - Background color:', randomColor);
    });
    
    // ลบ Elements (Remove Elements)
    removeElementBtn.addEventListener('click', function() {
        const extraElements = output.querySelectorAll('div:not(:first-child)');
        if (extraElements.length > 0) {
            extraElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateX(-100%)';
                setTimeout(() => element.remove(), 300);
            });
            showMessage('🗑️ ลบ Elements เพิ่มเติมแล้ว', 'success');
        } else {
            showMessage('⚠️ ไม่มี Elements ให้ลบ', 'error');
        }
    });
}

// ==========================================
// EVENT HANDLING EXAMPLES
// ==========================================

function initializeEventExamples() {
    const userForm = document.getElementById('userForm');
    const mouseArea = document.getElementById('mouseArea');
    const mouseX = document.getElementById('mouseX');
    const mouseY = document.getElementById('mouseY');
    
    // Form Submit Event
    userForm.addEventListener('submit', function(event) {
        event.preventDefault(); // ป้องกัน page refresh
        
        const nameInput = document.getElementById('nameInput');
        const emailInput = document.getElementById('emailInput');
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        
        // Form Validation
        if (!name || !email) {
            showMessage('❌ กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showMessage('❌ รูปแบบอีเมลไม่ถูกต้อง', 'error');
            return;
        }
        
        // Success
        showMessage(`✅ สวัสดี ${name}! ส่งข้อมูลสำเร็จ`, 'success');
        console.log('Form submitted:', { name, email });
        
        // Clear form
        nameInput.value = '';
        emailInput.value = '';
    });
    
    // Mouse Move Event
    mouseArea.addEventListener('mousemove', function(event) {
        const rect = mouseArea.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);
        
        mouseX.textContent = x;
        mouseY.textContent = y;
        
        // Change background based on mouse position
        const hue = (x + y) % 360;
        mouseArea.style.background = `linear-gradient(45deg, hsl(${hue}, 70%, 60%), hsl(${hue + 60}, 70%, 60%))`;
    });
    
    // Mouse Enter/Leave Events
    mouseArea.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
        console.log('Mouse entered the area');
    });
    
    mouseArea.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.background = 'linear-gradient(45deg, #ff6b6b, #feca57)';
        console.log('Mouse left the area');
    });
}

// ==========================================
// ASYNC PROGRAMMING EXAMPLES
// ==========================================

function initializeAsyncExamples() {
    const callbackBtn = document.getElementById('callbackDemo');
    const promiseBtn = document.getElementById('promiseDemo');
    const asyncBtn = document.getElementById('asyncDemo');
    const asyncOutput = document.getElementById('asyncOutput');
    
    // Callback Example
    callbackBtn.addEventListener('click', function() {
        showLoadingInOutput();
        
        // Simulate async operation with callback
        fetchDataWithCallback(function(error, data) {
            if (error) {
                updateAsyncOutput('❌ Callback Error: ' + error, 'error');
            } else {
                updateAsyncOutput('✅ Callback Success: ' + data, 'success');
            }
        });
    });
    
    // Promise Example
    promiseBtn.addEventListener('click', function() {
        showLoadingInOutput();
        
        fetchDataWithPromise()
            .then(data => {
                updateAsyncOutput('✅ Promise Success: ' + data, 'success');
                console.log('Promise resolved:', data);
            })
            .catch(error => {
                updateAsyncOutput('❌ Promise Error: ' + error, 'error');
                console.error('Promise rejected:', error);
            });
    });
    
    // Async/Await Example
    asyncBtn.addEventListener('click', async function() {
        showLoadingInOutput();
        
        try {
            const data = await fetchDataWithAsyncAwait();
            updateAsyncOutput('✅ Async/Await Success: ' + data, 'success');
            console.log('Async/Await success:', data);
        } catch (error) {
            updateAsyncOutput('❌ Async/Await Error: ' + error, 'error');
            console.error('Async/Await error:', error);
        }
    });
    
    function showLoadingInOutput() {
        asyncOutput.innerHTML = '<div class="loading"></div> <span>กำลังโหลด...</span>';
    }
    
    function updateAsyncOutput(message, type) {
        asyncOutput.innerHTML = `<p class="${type}">${message}</p>`;
    }
}

// Callback Function
function fetchDataWithCallback(callback) {
    setTimeout(() => {
        const success = Math.random() > 0.3;
        if (success) {
            callback(null, 'ข้อมูลจาก Callback ⏰ ' + new Date().toLocaleTimeString('th-TH'));
        } else {
            callback('เกิดข้อผิดพลาดใน Callback');
        }
    }, 1500);
}

// Promise Function
function fetchDataWithPromise() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.3;
            if (success) {
                resolve('ข้อมูลจาก Promise 🎯 ' + new Date().toLocaleTimeString('th-TH'));
            } else {
                reject('เกิดข้อผิดพลาดใน Promise');
            }
        }, 1500);
    });
}

// Async/Await Function
async function fetchDataWithAsyncAwait() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.3;
            if (success) {
                resolve('ข้อมูลจาก Async/Await 🚀 ' + new Date().toLocaleTimeString('th-TH'));
            } else {
                reject('เกิดข้อผิดพลาดใน Async/Await');
            }
        }, 1500);
    });
}

// ==========================================
// LOCAL STORAGE EXAMPLES
// ==========================================

function initializeStorageExamples() {
    const storageInput = document.getElementById('storageInput');
    const saveBtn = document.getElementById('saveData');
    const loadBtn = document.getElementById('loadData');
    const clearBtn = document.getElementById('clearData');
    const savedDataSpan = document.getElementById('savedData');
    
    // Load existing data on page load
    loadStoredData();
    
    // Save Data to localStorage
    saveBtn.addEventListener('click', function() {
        const data = storageInput.value.trim();
        
        if (!data) {
            showMessage('⚠️ กรุณากรอกข้อมูลก่อนบันทึก', 'error');
            return;
        }
        
        try {
            const storageData = {
                value: data,
                timestamp: new Date().toISOString(),
                id: Date.now()
            };
            
            localStorage.setItem('webAppData', JSON.stringify(storageData));
            savedDataSpan.textContent = data;
            storageInput.value = '';
            
            showMessage('💾 บันทึกข้อมูลสำเร็จ!', 'success');
            console.log('Data saved to localStorage:', storageData);
        } catch (error) {
            showMessage('❌ ไม่สามารถบันทึกข้อมูลได้: ' + error.message, 'error');
        }
    });
    
    // Load Data from localStorage
    loadBtn.addEventListener('click', loadStoredData);
    
    function loadStoredData() {
        try {
            const storedData = localStorage.getItem('webAppData');
            
            if (storedData) {
                const parsedData = JSON.parse(storedData);
                savedDataSpan.textContent = parsedData.value;
                showMessage(`📂 โหลดข้อมูลสำเร็จ (บันทึกเมื่อ: ${new Date(parsedData.timestamp).toLocaleString('th-TH')})`, 'success');
                console.log('Data loaded from localStorage:', parsedData);
            } else {
                savedDataSpan.textContent = '-';
                showMessage('📭 ไม่มีข้อมูลที่บันทึกไว้', 'error');
            }
        } catch (error) {
            showMessage('❌ ไม่สามารถโหลดข้อมูลได้: ' + error.message, 'error');
        }
    }
    
    // Clear Data from localStorage
    clearBtn.addEventListener('click', function() {
        try {
            localStorage.removeItem('webAppData');
            savedDataSpan.textContent = '-';
            showMessage('🗑️ ลบข้อมูลสำเร็จ!', 'success');
            console.log('Data cleared from localStorage');
        } catch (error) {
            showMessage('❌ ไม่สามารถลบข้อมูลได้: ' + error.message, 'error');
        }
    });
}

// ==========================================
// TERM DETAILS MODAL
// ==========================================

function showTermDetail(termType) {
    const modal = document.getElementById('termModal');
    const termDetail = document.getElementById('termDetail');
    
    const termData = {
        html: {
            title: '🏗️ HTML (HyperText Markup Language)',
            description: 'ภาษามาร์กอัปสำหรับสร้างโครงสร้างเว็บเพจ',
            features: [
                'ใช้ Tags เพื่อกำหนดโครงสร้าง',
                'มี Elements เช่น div, p, h1-h6, a, img',
                'รองรับ Semantic Elements',
                'เป็นพื้นฐานของทุกเว็บเพจ'
            ],
            example: `&lt;div&gt;\n  &lt;h1&gt;หัวข้อ&lt;/h1&gt;\n  &lt;p&gt;เนื้อหา&lt;/p&gt;\n&lt;/div&gt;`
        },
        css: {
            title: '🎨 CSS (Cascading Style Sheets)',
            description: 'ภาษาสำหรับจัดรูปแบบและตกแต่งเว็บเพจ',
            features: [
                'กำหนดสี, ฟอนต์, ขนาด',
                'จัดการ Layout ด้วย Flexbox, Grid',
                'ทำ Animation และ Transition',
                'Responsive Design'
            ],
            example: `.container {\n  display: flex;\n  background: #667eea;\n  border-radius: 10px;\n}`
        },
        js: {
            title: '⚡ JavaScript',
            description: 'ภาษาโปรแกรมมิ่งสำหรับเพิ่มความโต้ตอบในเว็บเพจ',
            features: [
                'จัดการ DOM Elements',
                'Handle Events (click, submit, etc.)',
                'ทำ HTTP Requests',
                'Async Programming (Promise, async/await)'
            ],
            example: `const button = document.querySelector('#btn');\nbutton.addEventListener('click', () => {\n  console.log('คลิกแล้ว!');\n});`
        },
        dom: {
            title: '🌳 DOM (Document Object Model)',
            description: 'การแสดงเอกสาร HTML ในรูปแบบ Tree Structure',
            features: [
                'แต่ละ Element เป็น Node',
                'สามารถเข้าถึงและแก้ไขได้ด้วย JavaScript',
                'มี Methods เช่น querySelector, getElementById',
                'Event Handling ทำผ่าน DOM'
            ],
            example: `document.getElementById('myElement');\ndocument.querySelector('.className');\nelement.addEventListener('click', handler);`
        }
    };
    
    const term = termData[termType];
    
    termDetail.innerHTML = `
        <h2>${term.title}</h2>
        <p style="font-size: 1.1rem; margin: 15px 0; color: #4a5568;">${term.description}</p>
        
        <h3>✨ คุณสมบัติสำคัญ:</h3>
        <ul style="margin: 15px 0;">
            ${term.features.map(feature => `<li style="margin: 8px 0;">${feature}</li>`).join('')}
        </ul>
        
        <h3>📝 ตัวอย่างโค้ด:</h3>
        <pre style="background: #2d3748; color: #e2e8f0; padding: 15px; border-radius: 8px; overflow-x: auto; font-family: 'Courier New', monospace;">${term.example}</pre>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    const modal = document.getElementById('termModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('termModal');
    if (event.target === modal) {
        closeModal();
    }
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Show success/error messages
function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success, .error');
    existingMessages.forEach(msg => msg.remove());
    
    const messageElement = document.createElement('div');
    messageElement.className = type;
    messageElement.textContent = message;
    
    // Add message to the first section
    const firstSection = document.querySelector('.section');
    firstSection.insertBefore(messageElement, firstSection.firstChild);
    
    // Auto-remove message after 3 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 3000);
}

// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Log page load time
window.addEventListener('load', function() {
    console.log('⏱️ Page fully loaded at:', new Date().toLocaleTimeString('th-TH'));
});