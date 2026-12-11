from app.pipeline.understand.detectors import detect_sensitive_values


def test_private_key_detector():
    text = "-----BEGIN PRIVATE KEY-----\nsecret-material"
    findings = detect_sensitive_values(text)
    assert any(finding["detector"] == "private_key" for finding in findings)


def test_api_key_detector():
    text = "api_key=abcdefghijklmnopqrstuvwxyz123456"
    findings = detect_sensitive_values(text)
    assert any(finding["detector"] == "api_key" for finding in findings)
