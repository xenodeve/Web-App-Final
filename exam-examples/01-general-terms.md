# คำศัพท์ทั่วไป Web Development (Part 1)

## คำศัพท์สำคัญ

### Frontend Technologies
- **HTML (HyperText Markup Language)**: ภาษามาร์กอัปสำหรับสร้างโครงสร้างเว็บเพจ
- **CSS (Cascading Style Sheets)**: ภาษาสำหรับจัดรูปแบบและตกแต่งเว็บเพจ
- **JavaScript**: ภาษาโปรแกรมมิ่งสำหรับเพิ่มความโต้ตอบในเว็บเพจ
- **React**: JavaScript library สำหรับสร้าง UI components
- **Component**: หน่วยการทำงานที่เก็บ UI และ logic ไว้ด้วยกัน
- **Props**: ข้อมูลที่ส่งจาก parent component ไปยัง child component
- **State**: ข้อมูลภายใน component ที่สามารถเปลี่ยนแปลงได้

### Backend Technologies
- **Node.js**: Runtime environment สำหรับรัน JavaScript บน server
- **Express.js**: Web framework สำหรับ Node.js
- **NestJS**: Framework สำหรับสร้าง scalable server-side applications
- **API (Application Programming Interface)**: ชุดของ protocols และ tools สำหรับสร้าง software applications
- **REST API**: Architectural style สำหรับ web services
- **HTTP Methods**: GET, POST, PUT, DELETE สำหรับ CRUD operations

### Database Terms
- **Database**: ระบบจัดเก็บข้อมูลอย่างเป็นระเบียบ
- **SQL**: ภาษาสำหรับจัดการ relational database
- **NoSQL**: ฐานข้อมูลแบบ non-relational
- **CRUD**: Create, Read, Update, Delete operations

### Development Concepts
- **MVC (Model-View-Controller)**: รูปแบบการออกแบบ software architecture
- **SPA (Single Page Application)**: แอปพลิเคชันที่ทำงานในหน้าเดียว
- **DOM (Document Object Model)**: การแสดงเอกสาร HTML ในรูปแบบ tree structure
- **Event**: การกระทำของผู้ใช้งาน เช่น click, hover, type
- **Callback**: function ที่เรียกใช้หลังจาก operation เสร็จสิ้น
- **Promise**: object ที่แสดงถึงผลลัพธ์ของ asynchronous operation

## แผนผังแนวคิด

```
Web Development
├── Frontend
│   ├── HTML (Structure)
│   ├── CSS (Styling)
│   ├── JavaScript (Behavior)
│   └── Frameworks
│       ├── React
│       ├── Vue.js
│       └── Angular
├── Backend
│   ├── Server
│   ├── Database
│   ├── APIs
│   └── Frameworks
│       ├── Express.js
│       ├── NestJS
│       └── FastAPI
└── Communication
    ├── HTTP Requests
    ├── REST APIs
    └── WebSockets
```

## ตัวอย่างการใช้งาน

### HTML Example
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Web App</title>
</head>
<body>
    <div id="root"></div>
    <script src="app.js"></script>
</body>
</html>
```

### CSS Example
```css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.button {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
```

### JavaScript DOM Manipulation
```javascript
// เลือก element
const button = document.getElementById('myButton');
const output = document.querySelector('.output');

// เพิ่ม event listener
button.addEventListener('click', function() {
    output.textContent = 'Button clicked!';
});

// สร้าง element ใหม่
const newDiv = document.createElement('div');
newDiv.className = 'new-element';
newDiv.textContent = 'Hello World';
document.body.appendChild(newDiv);
```