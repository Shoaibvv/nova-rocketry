"""
VIEWS = what Django answer when the website ask something.

every function get a "request" (the question) and return a
"response" (the answer). our answers are JSON = data the website can read.

    /api/subteams/         -> list of subteams
    /api/members/          -> list of team members
    /api/milestones/       -> the flight plan steps
    /api/gallery/          -> gallery photos
    /api/sponsors/         -> sponsors
    /api/sponsor-message/  -> (POST) save the sponsor form
"""

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import GalleryPhoto, Member, Milestone, Sponsor, SponsorMessage, Subteam


def answer(data, status=200):
    """
    small helper. make a JSON answer and add the "CORS" header.

    CORS = browser security. the website (localhost:3000) and Django
    (localhost:8000) are different addresses, so the browser block them
    from talking... unless Django say "it is ok, I trust this address".
    that is what the header below do.
    """
    response = JsonResponse(data, status=status, safe=False)  # safe=False let us send a list
    response["Access-Control-Allow-Origin"] = settings.FRONTEND_URL
    return response


# ---------- the "give me data" views ----------
# .values(...) pick only the columns we want, list(...) make it a normal python list


def subteams(request):
    data = list(Subteam.objects.values("name", "rocket_part", "lead", "summary", "details"))
    return answer(data)


def members(request):
    data = list(Member.objects.values("name", "role", "subteams", "bio", "photo"))
    return answer(data)


def milestones(request):
    data = list(Milestone.objects.values("title", "status", "details"))
    return answer(data)


def gallery(request):
    data = list(GalleryPhoto.objects.values("image", "caption"))
    return answer(data)


def sponsors(request):
    data = list(Sponsor.objects.values("name", "logo", "website"))
    return answer(data)


# ---------- the sponsor form ----------
# @csrf_exempt: normally Django want a special "csrf token" for forms.
# our form come from Next.js (not a Django page) so we turn that check off here.
# we still check the data carefully below.
@csrf_exempt
def sponsor_message(request):
    if request.method != "POST":
        return answer({"error": "Send the form with POST."}, status=405)

    # get what the person typed. .strip() remove extra spaces
    name = request.POST.get("name", "").strip()
    organization = request.POST.get("organization", "").strip()
    email = request.POST.get("email", "").strip()
    help_type = request.POST.get("help_type", "other").strip()
    message = request.POST.get("message", "").strip()

    # check the important stuff is there
    if not name or not email or not message:
        return answer({"error": "Message not sent. Fill in your name, email and message."}, status=400)

    # check the email look like an email
    try:
        validate_email(email)
    except ValidationError:
        return answer({"error": "Message not sent. That email address doesn't look right."}, status=400)

    # if someone send a weird help type, just call it "other"
    allowed_types = [choice[0] for choice in SponsorMessage.HELP_TYPES]
    if help_type not in allowed_types:
        help_type = "other"

    # cut very long text so nobody can fill our database with junk
    SponsorMessage.objects.create(
        name=name[:100],
        organization=organization[:150],
        email=email,
        help_type=help_type,
        message=message[:5000],
    )

    return answer({"ok": True}, status=201)
