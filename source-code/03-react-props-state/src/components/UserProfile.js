import React, { useState, useEffect } from 'react';

const UserProfile = ({ 
  initialName = '', 
  initialEmail = '', 
  initialAge = 18,
  theme = 'default',
  showAge = true,
  onSave 
}) => {
  // State for user data
  const [userData, setUserData] = useState({
    name: initialName,
    email: initialEmail,
    age: initialAge,
    phone: '',
    address: '',
    bio: ''
  });

  // State for form validation
  const [errors, setErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // State for additional features
  const [avatar, setAvatar] = useState('https://via.placeholder.com/100x100/667eea/ffffff?text=👤');
  const [lastSaved, setLastSaved] = useState(null);

  // Effect to validate form when userData changes
  useEffect(() => {
    validateForm();
  }, [userData]);

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!userData.name.trim()) {
      newErrors.name = 'ชื่อเป็นข้อมูลที่จำเป็น';
    } else if (userData.name.length < 2) {
      newErrors.name = 'ชื่อต้องมีอย่างน้อย 2 ตัวอักษร';
    }

    if (!userData.email.trim()) {
      newErrors.email = 'อีเมลเป็นข้อมูลที่จำเป็น';
    } else if (!/\S+@\S+\.\S+/.test(userData.email)) {
      newErrors.email = 'รูปแบบอีเมลไม่ถูกต้อง';
    }

    if (showAge && (userData.age < 1 || userData.age > 120)) {
      newErrors.age = 'อายุต้องอยู่ระหว่าง 1-120 ปี';
    }

    if (userData.phone && !/^[0-9]{10}$/.test(userData.phone.replace(/[-\s]/g, ''))) {
      newErrors.phone = 'เบอร์โทรต้องเป็นตัวเลข 10 หลัก';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle form submission
  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (onSave) {
        onSave(userData);
      }
      
      setLastSaved(new Date().toLocaleString('th-TH'));
      setIsEditing(false);
      
    } catch (error) {
      console.error('Save error:', error);
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle avatar change
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatar(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Reset form
  const handleReset = () => {
    setUserData({
      name: initialName,
      email: initialEmail,
      age: initialAge,
      phone: '',
      address: '',
      bio: ''
    });
    setErrors({});
    setIsEditing(false);
  };

  const isFormValid = Object.keys(errors).length === 0 && userData.name && userData.email;

  return (
    <div className={`user-profile ${theme}`}>
      <div className="profile-header">
        <img 
          src={avatar} 
          alt="Profile" 
          className="profile-avatar"
        />
        <h3>👤 User Profile</h3>
        {lastSaved && (
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            บันทึกล่าสุด: {lastSaved}
          </p>
        )}
      </div>

      {isEditing ? (
        <div className="profile-form">
          {/* Avatar Upload */}
          <div className="form-group">
            <label className="form-label">รูปโปรไฟล์</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              style={{ 
                padding: '8px',
                border: 'none',
                borderRadius: '8px',
                backgroundColor: 'rgba(255,255,255,0.9)'
              }}
            />
          </div>

          {/* Name */}
          <div className="form-group">
            <label className="form-label">ชื่อ *</label>
            <input
              type="text"
              value={userData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="กรอกชื่อของคุณ"
            />
            {errors.name && (
              <span style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>
                {errors.name}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">อีเมล *</label>
            <input
              type="email"
              value={userData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="example@email.com"
            />
            {errors.email && (
              <span style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>
                {errors.email}
              </span>
            )}
          </div>

          {/* Age (conditional) */}
          {showAge && (
            <div className="form-group">
              <label className="form-label">อายุ</label>
              <input
                type="number"
                value={userData.age}
                onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 0)}
                className={`form-input ${errors.age ? 'error' : ''}`}
                min="1"
                max="120"
              />
              {errors.age && (
                <span style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>
                  {errors.age}
                </span>
              )}
            </div>
          )}

          {/* Phone */}
          <div className="form-group">
            <label className="form-label">เบอร์โทร</label>
            <input
              type="tel"
              value={userData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="0812345678"
            />
            {errors.phone && (
              <span style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>
                {errors.phone}
              </span>
            )}
          </div>

          {/* Address */}
          <div className="form-group">
            <label className="form-label">ที่อยู่</label>
            <textarea
              value={userData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="form-input"
              placeholder="กรอกที่อยู่ของคุณ"
              rows="2"
            />
          </div>

          {/* Bio */}
          <div className="form-group">
            <label className="form-label">เกี่ยวกับตัวคุณ</label>
            <textarea
              value={userData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              className="form-input"
              placeholder="เล่าเกี่ยวกับตัวคุณ..."
              rows="3"
              maxLength="200"
            />
            <small style={{ opacity: 0.7 }}>
              {userData.bio.length}/200 ตัวอักษร
            </small>
          </div>

          {/* Form Actions */}
          <div className="profile-actions">
            <button 
              onClick={handleSave}
              className="btn btn-success"
              disabled={!isFormValid || isSaving}
            >
              {isSaving ? 'กำลังบันทึก...' : '💾 บันทึก'}
            </button>
            
            <button 
              onClick={() => setIsEditing(false)}
              className="btn btn-secondary"
              disabled={isSaving}
            >
              ❌ ยกเลิก
            </button>
            
            <button 
              onClick={handleReset}
              className="btn btn-secondary"
              disabled={isSaving}
            >
              🔄 รีเซ็ต
            </button>
          </div>

          {/* Form Status */}
          <div style={{ marginTop: '15px', textAlign: 'center' }}>
            {!isFormValid && (
              <div style={{ 
                color: '#ff6b6b', 
                fontSize: '0.9rem',
                padding: '10px',
                backgroundColor: 'rgba(255,107,107,0.1)',
                borderRadius: '8px'
              }}>
                ⚠️ กรุณาแก้ไขข้อผิดพลาดก่อนบันทึก
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="profile-view">
          {/* Display Mode */}
          <div style={{ 
            padding: '20px',
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: '10px'
          }}>
            <div style={{ marginBottom: '15px' }}>
              <strong>ชื่อ:</strong> {userData.name || 'ไม่ระบุ'}
            </div>
            <div style={{ marginBottom: '15px' }}>
              <strong>อีเมล:</strong> {userData.email || 'ไม่ระบุ'}
            </div>
            {showAge && (
              <div style={{ marginBottom: '15px' }}>
                <strong>อายุ:</strong> {userData.age} ปี
              </div>
            )}
            {userData.phone && (
              <div style={{ marginBottom: '15px' }}>
                <strong>เบอร์โทร:</strong> {userData.phone}
              </div>
            )}
            {userData.address && (
              <div style={{ marginBottom: '15px' }}>
                <strong>ที่อยู่:</strong> {userData.address}
              </div>
            )}
            {userData.bio && (
              <div style={{ marginBottom: '15px' }}>
                <strong>เกี่ยวกับ:</strong> {userData.bio}
              </div>
            )}
          </div>
          
          <div className="profile-actions">
            <button 
              onClick={() => setIsEditing(true)}
              className="btn btn-primary"
            >
              ✏️ แก้ไขข้อมูล
            </button>
          </div>
        </div>
      )}

      {/* Profile Stats */}
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        fontSize: '0.9rem'
      }}>
        <div>📊 สถิติโปรไฟล์:</div>
        <div>• ความสมบูรณ์: {Math.round((Object.values(userData).filter(v => v && v.toString().trim()).length / 6) * 100)}%</div>
        <div>• ช่องที่กรอก: {Object.values(userData).filter(v => v && v.toString().trim()).length}/6</div>
        <div>• สถานะ: {isFormValid ? '✅ ถูกต้อง' : '⚠️ ต้องแก้ไข'}</div>
      </div>
    </div>
  );
};

export default UserProfile;