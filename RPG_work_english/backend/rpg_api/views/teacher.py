from rest_framework import permissions
from django.db.models import Count, Q
from rest_framework.views import APIView
from rest_framework.response import Response
from ..models.core import User
from ..models.gameplay import BattleLog, Topic
from ..models.exams import ExamResult
from ..serializers import BattleLogSerializer


class TeacherStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated] # Debería ser IsTeacher

    def get(self, request):
        # 1. Ranking del grupo
        students = User.objects.filter(role='STUDENT').order_by('-current_xp')[:10]
        ranking = [{"name": s.username, "xp": s.current_xp, "lvl": s.level} for s in students]

        # 2. Puntos débiles del grupo (Agregación)
        weak_points = BattleLog.objects.values('question__topic__name').annotate(
            fails=Count('id', filter=Q(is_correct=False)),
            total=Count('id')
        ).order_by('-fails')

        return Response({
            "ranking": ranking,
            "weak_topics": list(weak_points)
        })

class ExportDataView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    """ Endpoint para exportar logs de actividad (Auditoría/Seguridad) """
    def get(self, request):
        logs = BattleLog.objects.all()
        serializer = BattleLogSerializer(logs, many=True)
        
        return Response({"message": "Data audit log",
                        "logs": serializer.data
                        })