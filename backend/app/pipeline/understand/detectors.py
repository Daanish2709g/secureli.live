import hashlib
import re


PATTERNS = {
    "api_key": (re.compile(r"(?i)(?:api[_ -]?key|token)[=:]\s*[A-Za-z0-9_-]{20,}"), "high"),
    "credit_card": (re.compile(r"\b(?:\d[ -]*?){13,19}\b"), "critical"),
    "private_key": (re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"), "critical"),
}


def detect_sensitive_values(text: str) -> list[dict]:
    findings = []
    for detector, (pattern, severity) in PATTERNS.items():
        for match in pattern.finditer(text):
            finding_text = match.group(0)
            evidence_hash = hashlib.sha256(finding_text.encode()).hexdigest()[:16]
            findings.append({
                "detector": detector,
                "severity": severity,
                "title": detector.replace("_", " ").title(),
                "description": f"Potential sensitive data detected by the {detector} detector.",
                "evidence": {"sha256_prefix": evidence_hash},
                "confidence": 0.92,
            })
    return findings
