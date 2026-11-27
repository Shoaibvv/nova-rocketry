"""
MODELS = the tables in our database.

each class below = one table. each line inside = one column.
after you change this file, run these 2 commands:
    python manage.py makemigrations
    python manage.py migrate
(it tell the database about your change)
"""

from django.db import models


class Subteam(models.Model):
    # the choices for which part of the rocket drawing light up.
    # left = saved in database, right = what you see in admin
    # (the order of subteams in admin = the order the rocket get built on the website)
    ROCKET_PARTS = [
        ("aero", "Nose cone, airframe and fins"),
        ("hardware", "Motor, recovery bay and nozzle"),
        ("avionics", "Avionics bay"),
        ("software", "Telemetry"),
        ("admin", "Livery and sponsor decals"),
    ]

    name = models.CharField(max_length=100)
    rocket_part = models.CharField(max_length=20, choices=ROCKET_PARTS)
    lead = models.CharField(max_length=100, blank=True, help_text="Leave empty if no lead yet.")
    summary = models.CharField(max_length=200, help_text="One short line.")
    details = models.TextField(help_text="One or two sentences about what this subteam does.")
    order = models.PositiveIntegerField(default=0, help_text="Small number = show first.")

    class Meta:
        ordering = ["order"]

    def __str__(self):
        # this is the name you see in the admin list
        return self.name


class Member(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(
        max_length=100, blank=True, help_text='Only for people with a title, like "Team Captain". Leave empty for others.'
    )
    subteams = models.CharField(
        max_length=200, blank=True, help_text='Write the subteam names exactly, split with a comma. Like "Avionics, Software".'
    )
    bio = models.TextField(blank=True, help_text="Optional. One short sentence.")
    photo = models.CharField(
        max_length=200,
        blank=True,
        help_text='Optional. Put the picture in frontend/public/team/ then write "/team/name.jpg".',
    )
    order = models.PositiveIntegerField(default=0, help_text="Small number = show first.")

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return f"{self.name} ({self.role})" if self.role else self.name


class Milestone(models.Model):
    # the steps of our "Flight plan" on the Projects page
    STATUSES = [
        ("done", "Done"),
        ("now", "In progress"),
        ("next", "Next"),
        ("goal", "Goal"),
    ]

    title = models.CharField(max_length=100)
    status = models.CharField(max_length=10, choices=STATUSES, default="next")
    details = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.title


class GalleryPhoto(models.Model):
    image = models.CharField(
        max_length=200, help_text='Put the picture in frontend/public/gallery/ then write "/gallery/name.jpg".'
    )
    caption = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.caption


class Sponsor(models.Model):
    name = models.CharField(max_length=100)
    logo = models.CharField(max_length=200, help_text='Put the logo in frontend/public/sponsors/ then write "/sponsors/name.png".')
    website = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order"]

    def __str__(self):
        return self.name


class SponsorMessage(models.Model):
    # every time someone send the form on the Sponsors page, one row get saved here
    HELP_TYPES = [
        ("funding", "Funding"),
        ("materials", "Materials or parts"),
        ("manufacturing", "Machining or manufacturing"),
        ("mentorship", "Mentorship"),
        ("other", "Something else"),
    ]

    name = models.CharField(max_length=100)
    organization = models.CharField(max_length=150, blank=True)
    email = models.EmailField()
    help_type = models.CharField(max_length=20, choices=HELP_TYPES, default="other")
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)  # time is saved automatic
    replied = models.BooleanField(default=False, help_text="Tick this after someone emails them back.")

    class Meta:
        ordering = ["-created_at"]  # newest first

    def __str__(self):
        return f"{self.name} - {self.get_help_type_display()}"
