# -*- coding: utf-8 -*-
"""
بوابة البرمجة - Programming Verse
دورات البرمجة للأطفال والكبار من المبتدئ إلى المتوسط
"""

from flask import Blueprint, render_template, request
from models import Course, Assignment

# إنشاء البلوبرينت
programming_bp = Blueprint('programming', __name__)

@programming_bp.route('/')
def index():
    """الصفحة الرئيسية لبوابة البرمجة"""
    # جلب جميع الدورات مرتبة حسب المستوى
    courses = Course.query.order_by(Course.level, Course.created_at).all()
    return render_template('verses/programming.html', courses=courses)

@programming_bp.route('/course/<int:course_id>')
def course_detail(course_id):
    """صفحة تفاصيل الدورة"""
    course = Course.query.get_or_404(course_id)
    assignments = Assignment.query.filter_by(course_id=course_id).order_by(Assignment.order_num).all()
    return render_template('verses/course_detail.html', course=course, assignments=assignments)

@programming_bp.route('/roadmap')
def roadmap():
    """خريطة الطريق التعليمية"""
    beginner_courses = Course.query.filter_by(level='مبتدئ').all()
    intermediate_courses = Course.query.filter_by(level='متوسط').all()
    return render_template('verses/roadmap.html', 
                         beginner_courses=beginner_courses,
                         intermediate_courses=intermediate_courses)