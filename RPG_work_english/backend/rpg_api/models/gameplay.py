from django.db import models
from django.conf import settings

class Topic(models.Model):
    name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    def __str__(self): return self.name

class Question(models.Model):
    DIFFICULTY_CHOICES = [
        ('A1', 'Beginner'), ('A2', 'Elementary'),
        ('B1', 'Intermediate'), ('B2', 'Upper Intermediate'),
        ('C1', 'Advanced'),
    ]
    topic = models.ForeignKey(Topic, on_delete=models.CASCADE, related_name='questions')
    text = models.TextField()
    difficulty = models.CharField(max_length=2, choices=DIFFICULTY_CHOICES, default='B1')
    image_url = models.URLField(blank=True, null=True)
    xp_reward = models.IntegerField(default=50)
    created_at = models.DateTimeField(auto_now_add=True)

class Answer(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE, related_name='answers')
    text = models.CharField(max_length=255)
    is_correct = models.BooleanField(default=False)
    damage_value = models.IntegerField(default=20)

class BattleLog(models.Model):
    # Usamos settings.AUTH_USER_MODEL para referenciar al usuario de core.py de forma segura
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    question = models.ForeignKey(Question, on_delete=models.SET_NULL, null=True)
    selected_answer = models.ForeignKey(Answer, on_delete=models.SET_NULL, null=True)
    is_correct = models.BooleanField()
    mode = models.CharField(max_length=10, default='ARENA')
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']