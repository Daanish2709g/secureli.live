from app.db.models import FindingSeverity


RULES = {
    "critical": FindingSeverity.critical,
    "high": FindingSeverity.high,
    "medium": FindingSeverity.medium,
    "low": FindingSeverity.low,
}


def severity_for_label(label: str) -> FindingSeverity:
    return RULES.get(label, FindingSeverity.low)


def remediation_story(finding_title: str, asset_name: str) -> str:
    return (
        f"Review '{asset_name}' for the {finding_title} finding, restrict sharing, "
        "rotate exposed credentials if applicable, and retain the evidence in the audit log."
    )
