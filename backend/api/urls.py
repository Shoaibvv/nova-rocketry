"""
URLS for our api. connect an address to a function in views.py
"""

from django.urls import path

from . import views

urlpatterns = [
    path("subteams/", views.subteams),
    path("members/", views.members),
    path("milestones/", views.milestones),
    path("gallery/", views.gallery),
    path("sponsors/", views.sponsors),
    path("sponsor-message/", views.sponsor_message),
]
