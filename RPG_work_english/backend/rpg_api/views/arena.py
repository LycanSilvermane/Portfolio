from rest_framework import viewsets, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from ..models.core import Question, BattleLog
from ..serializers import QuestionSerializer
import random

class ArenaBattleView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        questions = Question.Objects.all()
        question = random.choice(questions)
        serializer = QuestionSerializer(question)

        monster_data = {
            "name": "Grammar Goblin",
            "hp": 100,
            "image": f"imagen por {question.id}",
            "question": serializer.data
        }
        return Response(monster_data)
    
class SubmitAnswerView(APIView):
    def post(self, request):
        student = request.user
        question_id = request.data.get('question_id')
        answer_id = request.data.get('answer_id')
        mode = request.data.get('mode', 'ARENA')

        is_correct = True

        BattleLog.objects.create(student=student, question_id=question_id, is_correct=is_correct, mode=mode)

        if is_correct:
            return Response({"result": "HIT", "demage": 25, "feedback": "Excellent! correct verb form."})
        else:
            return Response({"result": "MISS", "demage_taken": 15, "feedback": "Wrong. Use Past Participle here."})
        