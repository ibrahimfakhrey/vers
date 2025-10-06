# -*- coding: utf-8 -*-
"""
بوابة الذكاء الاصطناعي - AI Verse
أدوات تفاعلية للذكاء الاصطناعي وممارسة عملية
"""

from flask import Blueprint, render_template, request
from models import AITool

# إنشاء البلوبرينت
ai_bp = Blueprint('ai', __name__)

@ai_bp.route('/')
def index():
    """الصفحة الرئيسية لبوابة الذكاء الاصطناعي"""
    tools = AITool.query.order_by(AITool.created_at).all()
    return render_template('verses/ai.html', tools=tools)

@ai_bp.route('/tool/<int:tool_id>')
def tool_detail(tool_id):
    """صفحة تفاصيل أداة الذكاء الاصطناعي"""
    tool = AITool.query.get_or_404(tool_id)
    return render_template('verses/ai.html', tool=tool)

@ai_bp.route('/practice/<int:tool_id>')
def practice(tool_id):
    """صفحة الممارسة التفاعلية"""
    tool = AITool.query.get_or_404(tool_id)
    return render_template('verses/ai.html', tool=tool)