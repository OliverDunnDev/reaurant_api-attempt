import requests

BASE_URL = "http://localhost:8547/api/ConsumerApi/v1/Restaurant/TheHungryUnicorn"
TOKEN = (
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6ImFwcGVsbGErYXBpQHJlc2"
    "RpYXJ5LmNvbSIsIm5iZiI6MTc1NDQzMDgwNSwiZXhwIjoxNzU0NTE3MjA1LCJpYXQiOjE3NTQ0MzA4"
    "MDUsImlzcyI6IlNlbGYiLCJhdWQiOiJodHRwczovL2FwaS5yZXNkaWFyeS5jb20ifQ.g3yLsufdk8Fn"
    "2094SB3J3XW-KdBc0DY9a2Jiu_56ud8"
)

HEADERS = {
    "Authorization": f"Bearer {TOKEN}",
    # NOTE: Remove or adjust Content-Type header for form data requests!
    # Requests will automatically set Content-Type to application/x-www-form-urlencoded
}

data = {
    "VisitDate": "2025-08-15",
    "PartySize": 4,
    "ChannelCode": "online"
}

print("Sending to:", f"{BASE_URL}/AvailabilitySearch")
print("Payload:", data)
print("Headers:", HEADERS)

response = requests.post(f"{BASE_URL}/AvailabilitySearch", data=data, headers=HEADERS)
print("Status code:", response.status_code)
print("Response body:", response.json())
