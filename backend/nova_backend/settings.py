"""
DJANGO SETTINGS for the Nova Rocketry backend.

most of this file is Django default stuff. the parts WE changed
have a comment that start with "NOVA:" so you can find them easy.

some settings read from "environment variables" (os.environ).
on your own computer you dont need to set anything, the defaults work.
on a real server you SHOULD set them (see README.md).
"""

import os
from pathlib import Path

# the folder this project is in
BASE_DIR = Path(__file__).resolve().parent.parent


# NOVA: secret key. on a real server put a long random one in DJANGO_SECRET_KEY.
# never share the real one on github!
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "dev-only-not-secret-change-me-on-the-server")

# NOVA: DEBUG show helpful error pages. good on your computer, BAD on real server.
# on the server set DJANGO_DEBUG=0
DEBUG = os.environ.get("DJANGO_DEBUG", "1") == "1"

# NOVA: which web addresses can talk to this Django. comma separated.
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")

# NOVA: where the Next.js website lives. Django let only this address
# send the sponsor form (this is called CORS, see api/views.py)
FRONTEND_URL = os.environ.get("FRONTEND_URL", "http://localhost:3000")


INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # NOVA: our own app. all our code is inside the "api" folder
    "api",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "nova_backend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "nova_backend.wsgi.application"


# NOVA: the database. SQLite = one simple file (db.sqlite3). good enough for us.
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}


AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]


LANGUAGE_CODE = "en-ca"

# NOVA: Newfoundland time! (yes it is 30 minutes different, it is real)
TIME_ZONE = "America/St_Johns"

USE_I18N = True
USE_TZ = True


# static files = css/js for the Django admin pages
STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
