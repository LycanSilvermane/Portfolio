from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from ..models.exams import Exam, ExamResult
from ..models.gameplay import Question, Answer

class BossEvaluationView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, exam_id):
        student = request.user
        user_answers = request.data.get('answers', {})

        exam = Exam.objects.get(id=exam_id)
        total_questions = exam.questions.count()
        correct_count = 0
        weak_topics = []

        ##--calcular nota--

        for q_id, a_id in user_answers.items():
            try:
                answer = Answer.objects.get(id=a_id, question_id=q_id)
                if answer.is_correct:
                    correct_count +=1
                else:
                    # saber que tema falló
                    question = Question.objects.get(id=q_id)
                    weak_topics.append(question.topic.name)
            except Answer.DoesNotExist:
                continue

            final_score = (correct_count / total_questions) * 100 if total_questions > 0 else 0

            # calcular nivel
            if final_score < 50: estimated = "B1 (Needs Review)"
            elif final_score < 85: estimated = "B2 (Target Reached)"
            else: estimated = "C1 (Advanced Mastery)"

            # generar recomendaciones
            unique_weakness = list(set(weak_topics))
            recommendation_text = f"Focus on: {', '.join(unique_weakness)}" if unique_weakness else "Excellent performance! Keep practicing vocabulary."

            # guardar resultado
            ExamResult.objects.create(
                student=student, exam=exam, score=final_score,
                level_estimated=estimated, recommendations=recommendation_text
            )

            return Response({
                "boss_defeated": final_score >= 60,
                "score": final_score,
                "level": estimated,
                "feedback": recommendation_text
            })