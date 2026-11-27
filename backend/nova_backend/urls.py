"""
MAIN URLS. the "map" of the whole backend.

    /admin/  -> Django admin control panel
    /api/... -> our data (see api/urls.py)
"""

from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("api.urls")),
]
