"""
ADMIN = the control panel at http://localhost:8000/admin

we "register" each model here so it show up in the admin.
then anyone on the team (with a login) can add members,
subteams, photos... WITHOUT touching any code. nice right?
"""

from django.contrib import admin

from .models import GalleryPhoto, Member, Milestone, Sponsor, SponsorMessage, Subteam

# the title on top of the admin pages
admin.site.site_header = "Nova Rocketry admin"
admin.site.site_title = "Nova Rocketry admin"


@admin.register(Subteam)
class SubteamAdmin(admin.ModelAdmin):
    list_display = ["name", "lead", "rocket_part", "order"]  # columns in the list
    list_editable = ["order"]  # you can change order right in the list


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = ["name", "role", "subteams", "order"]
    list_editable = ["order"]
    search_fields = ["name", "role"]


@admin.register(Milestone)
class MilestoneAdmin(admin.ModelAdmin):
    list_display = ["title", "status", "order"]
    list_editable = ["status", "order"]


@admin.register(GalleryPhoto)
class GalleryPhotoAdmin(admin.ModelAdmin):
    list_display = ["caption", "image", "order"]
    list_editable = ["order"]


@admin.register(Sponsor)
class SponsorAdmin(admin.ModelAdmin):
    list_display = ["name", "website", "order"]
    list_editable = ["order"]


@admin.register(SponsorMessage)
class SponsorMessageAdmin(admin.ModelAdmin):
    list_display = ["name", "organization", "email", "help_type", "created_at", "replied"]
    list_filter = ["replied", "help_type"]  # filter box on the right side
    list_editable = ["replied"]
    readonly_fields = ["created_at"]
    search_fields = ["name", "organization", "email"]
