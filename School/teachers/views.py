from django.shortcuts import render,redirect
from django.contrib import messages
from .models import Teacher

# Create your views here.

def teacher_list(request):
    teachers = Teacher.objects.all()
    return render(request, "index.html", {"allteachers": teachers})

# def add_teachers(request):
#     if request.method == "POST":
#         name = request.POST.get('name')
#         subject = request.POST.get('subject')
#         contact = request.POST.get('contact')
#         email = request.POST.get('email')
#         image = request.FILES.get('image')
        
#         teacher = Teacher(
#             name = name,
#             subject = subject,
#             contact = contact,
#             email = email,
#             image = image if image else None
#         )
#         teacher.save()
#         return redirect('all-teachers')
#     return render(request, "index.html")
def add_teachers(request):
    print(request)
    if request.method == "POST":
        name = request.POST.get('name')
        subject = request.POST.get('subject')
        contact = request.POST.get('contact')
        email = request.POST.get('email')
        image = request.FILES.get('image')

        # ✅ Check if email already exists
        if Teacher.objects.filter(email=email).exists():
            messages.error(request, "Email already in use. Please use a different email.")
            return redirect('all-teachers')  # reloads the same page with error message

        # ✅ Save new teacher if email is unique
        teacher = Teacher(
            name=name,
            subject=subject,
            contact=contact,
            email=email,
            image=image if image else None
        )
        teacher.save()
        messages.success(request, "Teacher added successfully!")
        return redirect('all-teachers')
    return render(request, "index.html")
def update_teacher(request, id):
    if request.method == "POST":
        name = request.POST.get('name')
        subject = request.POST.get('subject')
        contact = request.POST.get('contact')
        email = request.POST.get('email')
        image = request.FILES.get('image')
        
        teacher = Teacher(
            id = id,
            name = name,
            subject = subject,
            contact = contact,
            email = email,
            image = image if image else None
        )
        teacher.save()
        return redirect('all-teachers')
    return render(request, 'index.html',{'teacher' : teacher})

def delete_teacher(request,id):
    teacher = Teacher.objects.filter(id=id)
    teacher.delete()
    
    return redirect('all-teachers')
    