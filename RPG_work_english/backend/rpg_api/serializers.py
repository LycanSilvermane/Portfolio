from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Question, Answer, BattleLog, Exam, ExamResult

User = get_user_model()

class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'password', 'role', 'gender')

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class AnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = ('id', 'text', 'is_correct', 'damage_value')

class QuestionSerializer(serializers.ModelSerializer):
    answers = AnswerSerializer(many=True, read_only=True)
    topic_name = serializers.ReadOnlyField(source='topic.name')

    class Meta:
        model = Question
        fields = ('id', 'text', 'topic_name', 'difficulty', 'image_url', 'answers')

class BattleLogSerializer(serializers.ModelSerializer):
    student_name = serializers.ReadOnlyField(source='student.username')
    question_text = serializers.ReadOnlyField(source='question.text')

    class Meta:
        model = BattleLog
        fields = '__all__'