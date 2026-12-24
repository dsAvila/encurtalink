from datetime import timezone

from flask import Blueprint, jsonify, redirect, request
from sqlalchemy.exc import IntegrityError

from . import db
from .models import Link
from .utils import generate_short_code, normalize_and_validate_url

bp = Blueprint("main", __name__)


def _serialize_link(link: Link) -> dict:
    created_at = link.created_at
    if created_at.tzinfo is None:
        created_at = created_at.replace(tzinfo=timezone.utc)

    base_url = request.host_url.rstrip("/")
    return {
        "short_code": link.short_code,
        "short_url": f"{base_url}/{link.short_code}",
        "original_url": link.original_url,
        "created_at": created_at.isoformat().replace("+00:00", "Z"),
    }


@bp.post("/api/links")
def create_link():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Envie um JSON válido no corpo da requisição."}), 400

    original_url = normalize_and_validate_url(data.get("url"))
    if not original_url:
        return (
            jsonify(
                {"error": "Informe uma URL válida começando com http:// ou https://"}
            ),
            400,
        )

    for _ in range(5):
        link = Link(short_code=generate_short_code(), original_url=original_url)
        db.session.add(link)
        try:
            db.session.commit()
            return jsonify(_serialize_link(link)), 201
        except IntegrityError:
            db.session.rollback()

    return (
        jsonify({"error": "Não foi possível gerar um código único. Tente novamente."}),
        500,
    )


@bp.get("/<string:short_code>")
def redirect_to_original(short_code: str):
    link = db.session.scalar(db.select(Link).where(Link.short_code == short_code))
    if not link:
        return jsonify({"error": "Link não encontrado"}), 404

    response = redirect(link.original_url, code=302)
    response.headers["Cache-Control"] = "no-store"
    return response