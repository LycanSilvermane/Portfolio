from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from ..models import Question, BattleLog
from ..serializers import QuestionSerializer
import random

class ArenaMonsterView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Filtramos preguntas que el usuario no haya fallado demasiado o por nivel
        questions = Question.objects.all()
        question = random.choice(questions)
        
        return Response({
            "monster_name": f"Grammar {question.topic.name} Spirit",
            "monster_hp": 100,
            "svg_seed": f"monster_{question.id}",
            "question": QuestionSerializer(question).data
        })

class ActionView(APIView):
    """ Procesa el resultado de un ataque en la arena """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        question_id = request.data.get('question_id')
        answer_id = request.data.get('answer_id')
        is_correct = request.data.get('is_correct') # Validado en frontend o backend
        
        # Log de actividad para el profesor
        BattleLog.objects.create(
            student=request.user,
            question_id=question_id,
            is_correct=is_correct,
            mode='ARENA'
        )
        
        # Actualizar XP si es correcto
        if is_correct:
            request.user.current_xp += 20
            request.user.save()
            
        return Response({"status": "logged", "new_xp": request.user.current_xp})