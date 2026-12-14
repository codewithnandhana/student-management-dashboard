from django.db import models

# Create your models here.
class Student(models.Model):
    name=models.CharField(max_length=100)
    email=models.CharField()
    age=models.IntegerField()

    def ___str__(self):
        return self.name