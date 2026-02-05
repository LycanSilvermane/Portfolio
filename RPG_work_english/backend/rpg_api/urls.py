from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views.gameplay import ArenaMonsterView, ActionView
from .views.boss import BossEvaluationView # El que hicimos antes
from .views.teacher import TeacherStatsView, ExportDataView

urlpatterns = [
    # Auth
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Gameplay
    path('arena/next/', ArenaMonsterView.as_view()),
    path('arena/action/', ActionView.as_view()),
    
    # Boss / Exams
    path('boss/<int:exam_id>/evaluate/', BossEvaluationView.as_view()),
    
    # Teacher Dashboard
    path('teacher/stats/', TeacherStatsView.as_view()),
    path('teacher/export/', ExportDataView.as_view()),
]