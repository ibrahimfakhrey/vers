# -*- coding: utf-8 -*-
"""
بوابة الإنتاجية - Productivity Verse
نصائح الإنتاجية ومتابع العادات اليومية
"""

from flask import Blueprint, render_template, request
from models import ProductivityTip, Quote

# إنشاء البلوبرينت
productivity_bp = Blueprint('productivity', __name__)

@productivity_bp.route('/')
def index():
    """الصفحة الرئيسية لبوابة الإنتاجية"""
    tips = ProductivityTip.query.order_by(ProductivityTip.category, ProductivityTip.created_at).all()
    quotes = Quote.query.order_by(Quote.created_at.desc()).limit(3).all()
    
    # تجميع النصائح حسب الفئة
    categories = {}
    for tip in tips:
        if tip.category not in categories:
            categories[tip.category] = []
        categories[tip.category].append(tip)
    
    return render_template('verses/productivity.html', categories=categories, quotes=quotes)

@productivity_bp.route('/tip/<int:tip_id>')
def tip_detail(tip_id):
    """صفحة تفاصيل نصيحة الإنتاجية"""
    tip = ProductivityTip.query.get_or_404(tip_id)
    return render_template('verses/productivity.html', tip=tip)

@productivity_bp.route('/tracker')
def habit_tracker():
    """صفحة متابع العادات اليومية"""
    return render_template('verses/productivity.html')

@productivity_bp.route('/quotes')
def quotes():
    """صفحة الاقتباسات التحفيزية"""
    all_quotes = Quote.query.order_by(Quote.created_at.desc()).all()
    return render_template('verses/productivity.html', quotes=all_quotes)