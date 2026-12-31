"""
DolaCreator REST API Quickstart (Python 3.9+)
Usage: DOLACREATOR_API_KEY=sk_dola_xxx python examples/generate.py
"""

import os
import sys
import time
import uuid
import requests

BASE_URL = os.environ.get("DOLACREATOR_BASE_URL", "https://dolacreator.com").rstrip("/")
API_KEY = os.environ.get("DOLACREATOR_API_KEY")

if not API_KEY:
    print("Missing DOLACREATOR_API_KEY. Create one at https://dolacreator.com/studio/api-keys", file=sys.stderr)
    sys.exit(1)

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
}


def main():
    # 1. Quote upfront credit cost
    quote = requests.post(
        f"{BASE_URL}/api/generate/quote",
        headers=HEADERS,
        json={
            "mode": 1,
            "modelId": "veo",
            "resolutionOrDuration": "5 sec",
            "inputCount": 0,
        },
        timeout=30,
    ).json()
    print("Credit quote:", quote)

    # 2. Submit idempotent generation task
    create_resp = requests.post(
        f"{BASE_URL}/api/generate/create",
        headers=HEADERS,
        json={
            "clientRequestId": f"req_{uuid.uuid4()}",
            "mode": 1,
            "modelId": "veo",
            "prompt": "Slow cinematic push-in on a sunlit coastal lighthouse at golden hour, gentle waves, continuous 5-second take",
            "aspectRatio": "16:9",
            "resolutionOrDuration": "5 sec",
            "referenceUrls": [],
        },
        timeout=30,
    )
    created = create_resp.json()
    if not create_resp.ok:
        print("Create failed:", created, file=sys.stderr)
        sys.exit(1)
    print("Submitted task:", created)

    # 3. Poll until completed or failed
    message_id = created["messageId"]
    for i in range(40):
        time.sleep(3)
        status = requests.get(
            f"{BASE_URL}/api/generate/status",
            params={"messageId": message_id},
            headers=HEADERS,
            timeout=30,
        ).json()
        print(f"Poll #{i + 1}:", status.get("status"))
        if status.get("status") in ("completed", "failed"):
            print("Final result:", status)
            break


if __name__ == "__main__":
    main()
