# -*- coding: utf-8 -*-
"""
نماذج قاعدة البيانات لتطبيق شلبي فيرس
Database Models for Shalabi Verse Application
"""

from datetime import datetime

# SQLAlchemy imports - suppress linter warnings with type: ignore
from flask_sqlalchemy import SQLAlchemy  # type: ignore
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey  # type: ignore
from sqlalchemy.orm import relationship  # type: ignore

# إنشاء مثيل قاعدة البيانات
db = SQLAlchemy()

class Course(db.Model):
    """نموذج الدورات التدريبية - Programming Verse"""
    __tablename__ = 'courses'
    
    id = Column(Integer, primary_key=True)
    title_ar = Column(String(200), nullable=False)  # العنوان بالعربية
    description_ar = Column(Text, nullable=False)   # الوصف بالعربية
    icon = Column(String(100), nullable=False)      # أيقونة الدورة
    level = Column(String(50), nullable=False)      # المستوى: مبتدئ، متوسط، متقدم
    video_url = Column(String(500))                 # رابط الفيديو
    status = Column(String(50), default='متاح')     # حالة الدورة
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # العلاقات
    assignments = relationship('Assignment', backref='course', lazy=True)

class Assignment(db.Model):
    """نموذج المهام والواجبات"""
    __tablename__ = 'assignments'
    
    id = Column(Integer, primary_key=True)
    title_ar = Column(String(200), nullable=False)
    description_ar = Column(Text, nullable=False)
    course_id = Column(Integer, ForeignKey('courses.id'), nullable=False)
    order_num = Column(Integer, default=1)          # ترتيب المهمة
    created_at = Column(DateTime, default=datetime.utcnow)

class AITool(db.Model):
    """نموذج أدوات الذكاء الاصطناعي - AI Verse"""
    __tablename__ = 'ai_tools'
    
    id = Column(Integer, primary_key=True)
    name_ar = Column(String(200), nullable=False)
    description_ar = Column(Text, nullable=False)
    icon = Column(String(100), nullable=False)
    demo_video_url = Column(String(500))
    practice_url = Column(String(500))
    resources_url = Column(String(500))
    created_at = Column(DateTime, default=datetime.utcnow)

class SecurityTip(db.Model):
    """نموذج نصائح الأمان - Security Verse"""
    __tablename__ = 'security_tips'
    
    id = Column(Integer, primary_key=True)
    title_ar = Column(String(200), nullable=False)
    description_ar = Column(Text, nullable=False)
    category = Column(String(100), nullable=False)  # كلمات المرور، التصيد، وسائل التواصل، إلخ
    icon = Column(String(100), nullable=False)
    priority = Column(String(50), default='متوسط') # عالي، متوسط، منخفض
    created_at = Column(DateTime, default=datetime.utcnow)

class ProductivityTip(db.Model):
    """نموذج نصائح الإنتاجية - Productivity Verse"""
    __tablename__ = 'productivity_tips'
    
    id = Column(Integer, primary_key=True)
    title_ar = Column(String(200), nullable=False)
    description_ar = Column(Text, nullable=False)
    category = Column(String(100), nullable=False)  # إدارة الوقت، التركيز، إدارة الطاقة، إلخ
    icon = Column(String(100), nullable=False)
    difficulty = Column(String(50), default='سهل') # سهل، متوسط، صعب
    created_at = Column(DateTime, default=datetime.utcnow)

class Quote(db.Model):
    """نموذج الاقتباسات التحفيزية"""
    __tablename__ = 'quotes'
    
    id = Column(Integer, primary_key=True)
    text_ar = Column(Text, nullable=False)          # نص الاقتباس بالعربية
    author_ar = Column(String(200), nullable=False) # المؤلف بالعربية
    category = Column(String(100), nullable=False)  # فئة الاقتباس
    created_at = Column(DateTime, default=datetime.utcnow)