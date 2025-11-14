from django.urls import path
from .views import RegisterView, LoginView, UserBookingView, BusListCreateView,BusBookingView,BusDetailView

urlpatterns = [
    path("buses/", BusListCreateView.as_view(), name= 'buslist'),
    path("buses/<int:pk>/", BusDetailView.as_view(), name= 'bus-detail'),
    path('register/', RegisterView.as_view(), name = 'register'),
    path('login/', LoginView.as_view(), name= 'login'),
    path('user/<int:user_id>/bookings/', UserBookingView.as_view(), name= 'user-booking'),
    path('booking/', BusBookingView.as_view(), name= 'bus-bookings')
]
