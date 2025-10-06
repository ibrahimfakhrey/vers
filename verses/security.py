# -*- coding: utf-8 -*-
"""
بوابة الأمان - Security Verse
نصائح الأمان الرقمي واختبارات التقييم الذاتي
"""

from flask import Blueprint, render_template, request
from models import SecurityTip

# إنشاء البلوبرينت
security_bp = Blueprint('security', __name__)

@security_bp.route('/')
def index():
    """الصفحة الرئيسية لبوابة الأمان"""
    tips = SecurityTip.query.order_by(SecurityTip.category, SecurityTip.created_at).all()
    # تجميع النصائح حسب الفئة
    categories = {}
    for tip in tips:
        if tip.category not in categories:
            categories[tip.category] = []
        categories[tip.category].append(tip)
    return render_template('verses/security.html', categories=categories)

@security_bp.route('/tip/<int:tip_id>')
def tip_detail(tip_id):
    """صفحة تفاصيل نصيحة الأمان"""
    tip = SecurityTip.query.get_or_404(tip_id)
    return render_template('verses/security.html', tip=tip)

@security_bp.route('/quiz')
def quiz():
    """صفحة اختبار التقييم الذاتي"""
    return render_template('verses/security.html')

@security_bp.route('/best-practices')
def best_practices():
    """صفحة أفضل الممارسات"""
    return render_template('verses/security.html')