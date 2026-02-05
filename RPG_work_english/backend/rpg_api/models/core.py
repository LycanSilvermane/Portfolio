from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLES = (('STUDENT', 'Student'), ('TEACHER', 'Teacher'))
    GENDER = (('M', 'Male'), ('F', 'Female'), ('O', 'Other'))

    role = models.CharField(choices=ROLES, max_length=10, default='STUDENT')
    gender = models.CharField(choices=GENDER, max_length=1, blank=True)

    level = models.IntegerField(default=1)
    current_xp = models.IntegerField(default=0)
    total_battles = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.username} ({self.role})"
