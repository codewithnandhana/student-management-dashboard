from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Student
from .serializers import StudentSerializer

@api_view(['GET','POST','DELETE','PUT'])
def student_list(request):
    if request.method=='DELETE':
        student_id=request.data.get('id')
        student=Student.objects.get(id=student_id)
        student.delete()
        return Response({'student deleted successfully'})
    if request.method=='PUT':
        student_id=request.data.get('id')
        student=Student.objects.get(id=student_id)

        serializer=StudentSerializer(student,data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors,status=400)
    
    if request.method =='POST':
        serializer=StudentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors,status=400)
        

    students=Student.objects.all()
    serializer=StudentSerializer(students,many=True)
    return Response(serializer.data)
