#!/usr/bin/env python3
"""Manage Athena's persistent email-importance preferences."""

from __future__ import annotations

import argparse
import json
import os
import re
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


VALID_PRIORITIES = {"urgent", "important", "informational"}
VALID_STATUSES = {"active", "inactive"}
VALID_FEEDBACK = {"urgent", "important", "informational", "not-important", "suspicious"}


def default_store() -> Path:
    override = os.getenv("ATHENA_EMAIL_PREFERENCES_FILE")
    if override:
        return Path(override).expanduser()
    xdg = os.getenv("XDG_CONFIG_HOME")
    if xdg:
        return Path(xdg) / "athena-email-curation" / "preferences.json"
    hermes = os.getenv("HERMES_HOME")
    if hermes:
        return Path(hermes) / "config" / "athena-email-curation" / "preferences.json"
    return Path.home() / ".config" / "athena-email-curation" / "preferences.json"


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def empty_data() -> dict[str, Any]:
    return {"version": 1, "owner": "", "rules": [], "feedback": []}


def load(path: Path) -> dict[str, Any]:
    if not path.exists():
        raise SystemExit(f"Arquivo de preferências não encontrado: {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise SystemExit(f"Falha ao ler preferências: {exc}") from exc
    validate_data(data)
    return data


def validate_data(data: Any) -> None:
    if not isinstance(data, dict):
        raise SystemExit("A raiz das preferências deve ser um objeto JSON")
    if data.get("version") != 1:
        raise SystemExit("Versão de preferências não suportada")
    if not isinstance(data.get("rules"), list) or not isinstance(data.get("feedback"), list):
        raise SystemExit("Os campos rules e feedback devem ser listas")
    seen: set[str] = set()
    for rule in data["rules"]:
        if not isinstance(rule, dict):
            raise SystemExit("Cada regra deve ser um objeto")
        rule_id = rule.get("id")
        if not isinstance(rule_id, str) or not re.fullmatch(r"[a-z0-9][a-z0-9-]{1,62}", rule_id):
            raise SystemExit(f"ID de regra inválido: {rule_id!r}")
        if rule_id in seen:
            raise SystemExit(f"ID de regra duplicado: {rule_id}")
        seen.add(rule_id)
        if rule.get("priority") not in VALID_PRIORITIES:
            raise SystemExit(f"Prioridade inválida na regra {rule_id}")
        if rule.get("status") not in VALID_STATUSES:
            raise SystemExit(f"Status inválido na regra {rule_id}")
        for field in ("topics", "senders", "domains", "include", "exclude"):
            values = rule.get(field, [])
            if not isinstance(values, list) or not all(isinstance(item, str) for item in values):
                raise SystemExit(f"Campo {field} inválido na regra {rule_id}")
        urgent_hours = rule.get("urgent_hours", 72)
        if not isinstance(urgent_hours, int) or urgent_hours < 1 or urgent_hours > 8760:
            raise SystemExit(f"urgent_hours inválido na regra {rule_id}")


def atomic_write(path: Path, data: dict[str, Any]) -> None:
    validate_data(data)
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=".preferences-", suffix=".json", dir=path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            json.dump(data, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
        os.chmod(temporary, 0o600)
        os.replace(temporary, path)
        os.chmod(path, 0o600)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def normalized(values: list[str] | None) -> list[str]:
    output: list[str] = []
    seen: set[str] = set()
    for value in values or []:
        item = value.strip()
        key = item.casefold()
        if item and key not in seen:
            output.append(item)
            seen.add(key)
    return output


def cmd_init(args: argparse.Namespace) -> None:
    path = Path(args.file)
    if path.exists() and not args.force:
        load(path)
        print(f"Preferências já inicializadas: {path}")
        return
    data = empty_data()
    if args.defaults:
        defaults = Path(args.defaults)
        try:
            data = json.loads(defaults.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise SystemExit(f"Falha ao carregar padrões: {exc}") from exc
    atomic_write(path, data)
    print(f"Preferências inicializadas: {path}")


def cmd_validate(args: argparse.Namespace) -> None:
    data = load(Path(args.file))
    print(f"Preferências válidas | regras: {len(data['rules'])} | feedbacks: {len(data['feedback'])}")


def rule_summary(rule: dict[str, Any]) -> str:
    lines = [
        f"- {rule['id']}: {rule.get('title', '')}",
        f"  status={rule['status']} prioridade={rule['priority']} urgente_em={rule.get('urgent_hours', 72)}h",
        f"  motivo: {rule.get('reason', '')}",
    ]
    for key, label in (
        ("topics", "temas"),
        ("senders", "remetentes"),
        ("domains", "domínios"),
        ("include", "incluir"),
        ("exclude", "excluir"),
    ):
        if rule.get(key):
            lines.append(f"  {label}: {', '.join(rule[key])}")
    if rule.get("expires_at"):
        lines.append(f"  validade: {rule['expires_at']}")
    return "\n".join(lines)


def cmd_show(args: argparse.Namespace) -> None:
    data = load(Path(args.file))
    if args.json:
        print(json.dumps(data, ensure_ascii=False, indent=2))
        return
    print(f"Proprietário: {data.get('owner') or 'não definido'}")
    print(f"Regras: {len(data['rules'])} | Feedbacks: {len(data['feedback'])}")
    for rule in data["rules"]:
        print(rule_summary(rule))


def cmd_context(args: argparse.Namespace) -> None:
    data = load(Path(args.file))
    active = [rule for rule in data["rules"] if rule["status"] == "active"]
    print("PREFERÊNCIAS PERSISTENTES DE E-MAIL")
    print(f"Proprietário: {data.get('owner') or 'não definido'}")
    print(f"Regras ativas: {len(active)}")
    for rule in active:
        print(rule_summary(rule))
    if not active:
        print("Nenhuma regra ativa. Usar heurísticas somente como inferência.")


def cmd_upsert(args: argparse.Namespace) -> None:
    path = Path(args.file)
    data = load(path)
    existing = next((item for item in data["rules"] if item["id"] == args.id), None)
    created_at = existing.get("created_at", utc_now()) if existing else utc_now()
    rule = {
        "id": args.id,
        "title": args.title,
        "status": args.status,
        "priority": args.priority,
        "reason": args.reason,
        "topics": normalized(args.topic),
        "senders": normalized(args.sender),
        "domains": normalized(args.domain),
        "include": normalized(args.include),
        "exclude": normalized(args.exclude),
        "urgent_hours": args.urgent_hours,
        "expires_at": args.expires,
        "created_at": created_at,
        "updated_at": utc_now(),
    }
    if existing:
        data["rules"][data["rules"].index(existing)] = rule
        action = "atualizada"
    else:
        data["rules"].append(rule)
        action = "criada"
    atomic_write(path, data)
    print(f"Regra {action}: {args.id}")


def cmd_feedback(args: argparse.Namespace) -> None:
    path = Path(args.file)
    data = load(path)
    data["feedback"].append(
        {
            "created_at": utc_now(),
            "label": args.label,
            "rule_id": args.rule_id,
            "sender_pattern": args.sender_pattern,
            "subject_pattern": args.subject_pattern,
            "reason": args.reason,
        }
    )
    if len(data["feedback"]) > args.keep:
        data["feedback"] = data["feedback"][-args.keep :]
    atomic_write(path, data)
    print(f"Feedback registrado: {args.label}")


def cmd_deactivate(args: argparse.Namespace) -> None:
    path = Path(args.file)
    data = load(path)
    rule = next((item for item in data["rules"] if item["id"] == args.id), None)
    if not rule:
        raise SystemExit(f"Regra não encontrada: {args.id}")
    rule["status"] = "inactive"
    rule["updated_at"] = utc_now()
    atomic_write(path, data)
    print(f"Regra desativada: {args.id}")


def email_domain(sender: str) -> str:
    match = re.search(r"@([^>\s]+)", sender.casefold())
    return match.group(1).strip(".>") if match else ""


def cmd_match(args: argparse.Namespace) -> None:
    data = load(Path(args.file))
    sender = args.sender.casefold()
    domain = email_domain(sender)
    haystack = f"{args.subject}\n{args.snippet}".casefold()
    matches: list[dict[str, Any]] = []
    for rule in data["rules"]:
        if rule["status"] != "active":
            continue
        excluded = [term for term in rule.get("exclude", []) if term.casefold() in haystack]
        score = 0
        reasons: list[str] = []
        if any(item.casefold() in sender for item in rule.get("senders", [])):
            score += 4
            reasons.append("remetente")
        if domain and any(domain == item.casefold().lstrip("@") for item in rule.get("domains", [])):
            score += 3
            reasons.append("domínio")
        for label, key in (("tema", "topics"), ("palavra", "include")):
            hits = [term for term in rule.get(key, []) if term.casefold() in haystack]
            if hits:
                score += min(len(hits), 3)
                reasons.append(f"{label}: {', '.join(hits[:3])}")
        if score or excluded:
            matches.append(
                {
                    "id": rule["id"],
                    "priority": rule["priority"],
                    "score": score,
                    "excluded": bool(excluded),
                    "reasons": reasons,
                    "exclusions": excluded,
                }
            )
    matches.sort(key=lambda item: (item["excluded"], -item["score"], item["id"]))
    print(json.dumps(matches, ensure_ascii=False, indent=2))


def parser() -> argparse.ArgumentParser:
    root = argparse.ArgumentParser(description=__doc__)
    root.add_argument("--file", default=str(default_store()), help="arquivo persistente de preferências")
    commands = root.add_subparsers(dest="command", required=True)

    init = commands.add_parser("init", help="inicializar preferências")
    init.add_argument("--defaults", help="JSON com regras iniciais")
    init.add_argument("--force", action="store_true", help="substituir arquivo existente")
    init.set_defaults(func=cmd_init)

    show = commands.add_parser("show", help="listar regras e feedbacks")
    show.add_argument("--json", action="store_true")
    show.set_defaults(func=cmd_show)

    validate = commands.add_parser("validate", help="validar estrutura")
    validate.set_defaults(func=cmd_validate)

    context = commands.add_parser("context", help="imprimir contexto conciso para classificação")
    context.set_defaults(func=cmd_context)

    upsert = commands.add_parser("upsert", help="criar ou substituir uma regra confirmada")
    upsert.add_argument("--id", required=True)
    upsert.add_argument("--title", required=True)
    upsert.add_argument("--reason", required=True)
    upsert.add_argument("--status", choices=sorted(VALID_STATUSES), default="active")
    upsert.add_argument("--priority", choices=sorted(VALID_PRIORITIES), default="important")
    upsert.add_argument("--topic", action="append")
    upsert.add_argument("--sender", action="append")
    upsert.add_argument("--domain", action="append")
    upsert.add_argument("--include", action="append")
    upsert.add_argument("--exclude", action="append")
    upsert.add_argument("--urgent-hours", type=int, default=72)
    upsert.add_argument("--expires")
    upsert.set_defaults(func=cmd_upsert)

    feedback = commands.add_parser("feedback", help="registrar correção do usuário")
    feedback.add_argument("--label", choices=sorted(VALID_FEEDBACK), required=True)
    feedback.add_argument("--rule-id")
    feedback.add_argument("--sender-pattern")
    feedback.add_argument("--subject-pattern")
    feedback.add_argument("--reason", required=True)
    feedback.add_argument("--keep", type=int, default=200)
    feedback.set_defaults(func=cmd_feedback)

    deactivate = commands.add_parser("deactivate", help="desativar regra após confirmação")
    deactivate.add_argument("--id", required=True)
    deactivate.set_defaults(func=cmd_deactivate)

    match = commands.add_parser("match", help="encontrar regras candidatas para uma mensagem")
    match.add_argument("--sender", default="")
    match.add_argument("--subject", default="")
    match.add_argument("--snippet", default="")
    match.set_defaults(func=cmd_match)

    return root


def main() -> None:
    args = parser().parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
