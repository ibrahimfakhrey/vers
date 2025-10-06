# -*- coding: utf-8 -*-
"""
تطبيق شلبي فيرس - Shalabi Verse
تطبيق تعليمي تفاعلي للمتحدثين بالعربية
"""

from flask import Flask, render_template
from datetime import datetime
import os

def create_app():
    """إنشاء تطبيق Flask"""
    app = Flask(__name__)
    
    # إعدادات قاعدة البيانات
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///shalabi_verse.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = 'shalabi-verse-secret-key-2024'
    
    # تهيئة قاعدة البيانات
    from models import db
    db.init_app(app)
    
    # تسجيل البلوبرينتس (Blueprints) للبوابات المختلفة
    from verses.programming import programming_bp
    from verses.ai import ai_bp
    from verses.security import security_bp
    from verses.productivity import productivity_bp
    
    app.register_blueprint(programming_bp, url_prefix='/programming')
    app.register_blueprint(ai_bp, url_prefix='/ai')
    app.register_blueprint(security_bp, url_prefix='/security')
    app.register_blueprint(productivity_bp, url_prefix='/productivity')
    
    # الصفحة الرئيسية
    @app.route('/')
    def home():
        """الصفحة الرئيسية مع البوابات الأربع"""
        return render_template('index.html')
    
    # إنشاء الجداول عند بدء التطبيق
    with app.app_context():
        db.create_all()
    
    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, host='0.0.0.0', port=5001)