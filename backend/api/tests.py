"""
TESTS = small robots that check our code still work.
run them with:   python manage.py test
"""

from django.test import TestCase

from .models import Member, SponsorMessage


class ApiTests(TestCase):
    # load our starter data before each test
    fixtures = ["starter_data"]

    def test_members_list(self):
        response = self.client.get("/api/members/")
        self.assertEqual(response.status_code, 200)
        names = [m["name"] for m in response.json()]
        self.assertIn("Andrew", names)
        self.assertEqual(len(names), Member.objects.count())

    def test_sponsor_form_saves_message(self):
        response = self.client.post(
            "/api/sponsor-message/",
            {"name": "Test Person", "email": "test@example.com", "help_type": "funding", "message": "Hello!"},
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(SponsorMessage.objects.count(), 1)

    def test_sponsor_form_needs_email(self):
        response = self.client.post("/api/sponsor-message/", {"name": "No Email", "message": "Hi"})
        self.assertEqual(response.status_code, 400)
        self.assertEqual(SponsorMessage.objects.count(), 0)
