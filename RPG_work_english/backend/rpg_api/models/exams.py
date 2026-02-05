from django.db import models
from django.conf  import settings
from .gameplay import Question

class Exam(models.Model):
    name = models.CharField(max_length=100)
    question = models.ManyToManyField(Question)
    time_limit_seconds = models.IntegerField(default=300)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    is_active = models.BooleanField(default=True)

class ExamResult(models.Model):
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    score = models.FloatField()
    level_estimated = models.CharField(max_length=10)
    recommendations = models.TextField()
    date_taken = models.DateTimeField(auto_now_add=True)
    